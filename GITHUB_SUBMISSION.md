# Connecting this project to GitHub

Do this once, then check the three commits landed. You need owner or admin rights on the workspace.

## 1. Connect

1. Open **Project settings** (project name, top left → Settings; on mobile: bottom-right `...` → Settings).
2. Go to **Git**.
3. Next to **GitHub**, click **Connect** and pick your GitHub account.

Lovable creates a **new private repository** and starts syncing. It cannot attach a repository that already exists, so the repo will be created for you. The whole project syncs; your assessment is the `claims-platform/` folder inside it.

## 2. Confirm the three commits are there

1. Stay on **Project settings → Git**. The repository should read **Connected**, and the status card should say Lovable and GitHub are on the same commit.
2. Click **View on GitHub**, then open the **Commits** page.
3. Check these three messages are present (newest first):

| Commit | Message |
| --- | --- |
| `a27de59` | Docs: architecture, AI journal, Kafka compose, run guide |
| `bb89cf6` | Angular frontend: claimant and staff screens |
| `411114c` | Claims backend: domain workflow, API, outbox to Kafka, tests |

A fourth commit, `d57ad44 template: tanstack_start_ts_current-b39902f9c69e`, is the project's starting template — it is not part of the assessment.

## 3. If a commit is missing

- Open the repository's **Code** page and check the branch shown at the top left. It should be `main`. Lovable syncs one branch at a time; work on any other branch will not appear until it is merged into `main`.
- Back on **Project settings → Git**, use **Re-check status**. If the card says the repository and Lovable have diverged, do not force anything — the missing work is on a `lovable-sync` branch in the repository; merge that branch into `main`, then re-check.
- If the status card still disagrees after that, tell me what it says and I'll fix it from here.

## 4. Before you submit

The repository is **private**, so the assessment panel cannot open it. Either add them as collaborators on GitHub, or make the repository public — your call.

Rewrite `claims-platform/docs/AI_JOURNAL.md` in your own words first. It was written from my build session, and the panel will question you on every line of it.
