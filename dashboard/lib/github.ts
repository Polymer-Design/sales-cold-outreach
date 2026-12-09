// Shared GitHub REST helpers - server-only. Every write here uses GITHUB_DISPATCH_TOKEN
// (a classic PAT, "repo" scope), the same credential Zapier used to hold for the old
// Dubsado -> Zapier -> GitHub hop.
const REPO = "Polymer-Design/sales-cold-outreach";
const API = `https://api.github.com/repos/${REPO}`;

export type CallBookedPayload = {
  name: string;
  email: string;
  icp: "startups" | "churches";
  appointment_time: string;
  org_name?: string;
  source?: string; // e.g. "cal.com webhook" or "dashboard manual form"
  // What they booked about. "website" = the original website intro calls; "systems" =
  // AI & Systems (Foundations-first); "both" / "unsure" when they picked that on the form.
  // Optional so older callers (the dashboard's manual form) keep working as "website".
  offer?: "website" | "systems" | "both" | "unsure";
  // Every booking-form answer, flattened to "Question: answer" lines, so the brief can
  // use them (where they're stuck, team size, tools, AI use today, timeline...).
  answers?: string;
};

function authHeaders(token: string) {
  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
  };
}

export async function dispatchCallBooked(payload: CallBookedPayload, token: string) {
  const res = await fetch(`${API}/dispatches`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({
      event_type: "call_booked",
      client_payload: {
        name: payload.name,
        email: payload.email,
        icp: payload.icp,
        appointment_time: payload.appointment_time,
        org_name: payload.org_name ?? "",
        source: payload.source ?? "",
        offer: payload.offer ?? "website",
        answers: payload.answers ?? "",
      },
    }),
  });
  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`GitHub rejected the dispatch (${res.status}): ${detail.slice(0, 300)}`);
  }
}

// Fires a workflow_dispatch run. Used by the Vercel cron routes (app/api/cron) as the
// primary scheduler - GitHub's own `schedule:` trigger was firing 4-6h late or not at
// all. The workflows themselves skip duplicate same-day/same-slot runs, so a double
// trigger here costs a ~10s guard job, not a second Claude run.
export async function dispatchWorkflow(workflowFile: string, token: string) {
  const res = await fetch(`${API}/actions/workflows/${workflowFile}/dispatches`, {
    method: "POST",
    headers: authHeaders(token),
    body: JSON.stringify({ ref: "main" }),
  });
  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`GitHub rejected the workflow dispatch (${res.status}): ${detail.slice(0, 300)}`);
  }
}

export type OpenPR = {
  number: number;
  title: string;
  html_url: string;
  head: { ref: string; sha: string };
  body: string | null;
};

// The booking-reply skill always titles its PR "Booking reply: {name} @ {org}" and its
// only changed file lives under data/queue/pending-approval/ - filter on both so an
// unrelated open PR never shows up as something to approve here.
export async function listBookingReplyPRs(token: string): Promise<OpenPR[]> {
  const res = await fetch(`${API}/pulls?state=open&per_page=50`, {
    headers: authHeaders(token),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Failed to list PRs (${res.status}): ${await res.text()}`);
  const prs: OpenPR[] = await res.json();
  const titled = prs.filter((pr) => pr.title.startsWith("Booking reply:"));

  const checked = await Promise.all(
    titled.map(async (pr) => {
      const filesRes = await fetch(`${API}/pulls/${pr.number}/files`, {
        headers: authHeaders(token),
        cache: "no-store",
      });
      if (!filesRes.ok) return null;
      const files: { filename: string }[] = await filesRes.json();
      const touchesQueue = files.some((f) => f.filename.startsWith("data/queue/pending-approval/"));
      return touchesQueue ? pr : null;
    })
  );
  return checked.filter((pr): pr is OpenPR => pr !== null);
}

// Looks a single PR up through the same filter listBookingReplyPRs applies (title +
// touches data/queue/pending-approval/) - every write endpoint (save edit, approve)
// uses this instead of touching an arbitrary PR number directly.
export async function getBookingReplyPR(prNumber: number, token: string): Promise<OpenPR> {
  const prs = await listBookingReplyPRs(token);
  const pr = prs.find((p) => p.number === prNumber);
  if (!pr) throw new Error(`PR #${prNumber} not found, not open, or not a booking-reply draft.`);
  return pr;
}

export type PRDraftFile = {
  path: string;
  sha: string;
  content: string; // decoded
};

export async function getPRDraftFile(pr: OpenPR, token: string): Promise<PRDraftFile> {
  const filesRes = await fetch(`${API}/pulls/${pr.number}/files`, {
    headers: authHeaders(token),
    cache: "no-store",
  });
  if (!filesRes.ok) throw new Error(`Failed to list PR files (${filesRes.status})`);
  const files: { filename: string }[] = await filesRes.json();
  const file = files.find((f) => f.filename.startsWith("data/queue/pending-approval/"));
  if (!file) throw new Error(`PR #${pr.number} has no file under data/queue/pending-approval/`);

  const contentRes = await fetch(
    `${API}/contents/${encodeURIComponent(file.filename)}?ref=${encodeURIComponent(pr.head.ref)}`,
    { headers: authHeaders(token), cache: "no-store" }
  );
  if (!contentRes.ok) throw new Error(`Failed to read ${file.filename} (${contentRes.status})`);
  const data: { content: string; sha: string; encoding: string } = await contentRes.json();
  const content = Buffer.from(data.content, data.encoding as BufferEncoding).toString("utf-8");
  return { path: file.filename, sha: data.sha, content };
}

// Pushes an edited draft back onto the PR's own branch - this is a normal commit on an
// unmerged branch, nothing lands on main and nothing sends until approvePR() merges it.
export async function updatePRDraftFile(
  path: string,
  branch: string,
  sha: string,
  newContent: string,
  token: string
) {
  const res = await fetch(`${API}/contents/${encodeURIComponent(path)}`, {
    method: "PUT",
    headers: authHeaders(token),
    body: JSON.stringify({
      message: "Edit booking reply draft via Outreach Command Center",
      content: Buffer.from(newContent, "utf-8").toString("base64"),
      sha,
      branch,
    }),
  });
  if (!res.ok) throw new Error(`Failed to save edit (${res.status}): ${await res.text()}`);
}

// The approval step, full stop - CLAUDE.md's hard rule is "a human merges the approval
// PR"; this IS that merge, just clicked from the dashboard instead of GitHub's PR screen.
export async function approvePR(prNumber: number, token: string) {
  const res = await fetch(`${API}/pulls/${prNumber}/merge`, {
    method: "PUT",
    headers: authHeaders(token),
    body: JSON.stringify({ merge_method: "squash" }),
  });
  if (!res.ok) throw new Error(`Failed to merge PR #${prNumber} (${res.status}): ${await res.text()}`);
}

// Discard a drafted reply without sending it - bot/autoresponder replies, spam, or
// anything else that shouldn't get a booking-reply sent. Closes the PR unmerged (its
// draft file lives only on that PR's branch, so nothing reaches main or ever sends) and
// best-effort deletes the branch to keep things tidy. Branch deletion failing is never
// fatal - the PR being closed is what actually matters.
export async function rejectPR(prNumber: number, branch: string, token: string) {
  const res = await fetch(`${API}/pulls/${prNumber}`, {
    method: "PATCH",
    headers: authHeaders(token),
    body: JSON.stringify({ state: "closed" }),
  });
  if (!res.ok) throw new Error(`Failed to close PR #${prNumber} (${res.status}): ${await res.text()}`);

  await fetch(`${API}/git/refs/heads/${encodeURIComponent(branch)}`, {
    method: "DELETE",
    headers: authHeaders(token),
  }).catch(() => {});
}

// --- Hot-tier lead review (dashboard "Hot Leads" tab) ---------------------------------
// daily-run.md step 4 opens one "Hot tier drafts YYYY-MM-DD" PR per run, which can hold
// MULTIPLE leads' draft files at once (unlike booking-reply, one PR per reply) - so these
// helpers operate at the PR level for listing/approving and at the individual-file level
// for editing/removing a single lead out of a shared batch.

// The pipeline always titles this PR "Hot tier drafts ..." and its files always live
// under data/queue/drafts/ - filtering on both keeps this from ever touching an unrelated
// open PR, same discipline as listBookingReplyPRs.
export async function listHotTierPRs(token: string): Promise<OpenPR[]> {
  const res = await fetch(`${API}/pulls?state=open&per_page=50`, {
    headers: authHeaders(token),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Failed to list PRs (${res.status}): ${await res.text()}`);
  const prs: OpenPR[] = await res.json();
  const titled = prs.filter((pr) => pr.title.startsWith("Hot tier drafts"));

  const checked = await Promise.all(
    titled.map(async (pr) => {
      const filesRes = await fetch(`${API}/pulls/${pr.number}/files`, {
        headers: authHeaders(token),
        cache: "no-store",
      });
      if (!filesRes.ok) return null;
      const files: { filename: string }[] = await filesRes.json();
      const touchesQueue = files.some((f) => f.filename.startsWith("data/queue/drafts/"));
      return touchesQueue ? pr : null;
    })
  );
  return checked.filter((pr): pr is OpenPR => pr !== null);
}

export async function getHotTierPR(prNumber: number, token: string): Promise<OpenPR> {
  const prs = await listHotTierPRs(token);
  const pr = prs.find((p) => p.number === prNumber);
  if (!pr) throw new Error(`PR #${prNumber} not found, not open, or not a hot-tier batch.`);
  return pr;
}

// Plural version of getPRDraftFile - a hot-tier PR can hold several leads' files at once.
export async function getPRDraftFiles(pr: OpenPR, token: string): Promise<PRDraftFile[]> {
  const filesRes = await fetch(`${API}/pulls/${pr.number}/files`, {
    headers: authHeaders(token),
    cache: "no-store",
  });
  if (!filesRes.ok) throw new Error(`Failed to list PR files (${filesRes.status})`);
  const files: { filename: string }[] = await filesRes.json();
  const matches = files.filter((f) => f.filename.startsWith("data/queue/drafts/"));

  return Promise.all(
    matches.map(async (f) => {
      const contentRes = await fetch(
        `${API}/contents/${encodeURIComponent(f.filename)}?ref=${encodeURIComponent(pr.head.ref)}`,
        { headers: authHeaders(token), cache: "no-store" }
      );
      if (!contentRes.ok) throw new Error(`Failed to read ${f.filename} (${contentRes.status})`);
      const data: { content: string; sha: string; encoding: string } = await contentRes.json();
      const content = Buffer.from(data.content, data.encoding as BufferEncoding).toString("utf-8");
      return { path: f.filename, sha: data.sha, content };
    })
  );
}

// Removes ONE lead's file from a shared hot-tier PR branch without touching any sibling
// lead also waiting in that same PR - a real commit on the still-unmerged branch, so
// nothing reaches main and nothing sends. If this was the last file in the PR, the PR has
// nothing left to merge; callers close it the same way rejectPR does.
export async function deletePRFile(path: string, branch: string, sha: string, token: string) {
  const res = await fetch(`${API}/contents/${encodeURIComponent(path)}`, {
    method: "DELETE",
    headers: authHeaders(token),
    body: JSON.stringify({
      message: `Remove hot-tier draft ${path} via Outreach Command Center`,
      sha,
      branch,
    }),
  });
  if (!res.ok) throw new Error(`Failed to remove ${path} (${res.status}): ${await res.text()}`);
}
