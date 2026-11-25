# Submit checklist — makefun-x-reposts-02

Entry: "Get the most reposts and likes on make.fun's newest X posts"
($500, top 50). Deadline: **28 November 2026, 07:30 UTC (14:30 WIB)**.
Account: make.fun @tidy-owl-11. X account for the posts: @FatirZain12.
Play code in every draft: `makefun-gumdrop-trinket-husky` (code 0).

This repository is built and validated locally, but it is **not submittable
yet**: `POSTS.json` still holds the placeholder, and there is no public
GitHub repository to submit from. Work through the three steps below in
order.

## 1. Post the drafts on X (Joni)

- Post the five texts in `POST-DRAFT.md` from the public account
  @FatirZain12, each as a **quote** (Repost, then Quote) of the pool post
  named beside it — one of your posts per make.fun post, never the same
  pool post twice.
- Each text already carries `make.fun` and the play code
  `makefun-gumdrop-trinket-husky`; post it exactly as written. A post's text
  cannot be edited once it is up.
- If @makefunai posts more before the deadline, you can answer the new ones
  too (10 of the 15 slots are free) — see the "If @makefunai posts more"
  section of `POST-DRAFT.md`.
- Keep the posts up and the account public until the results are out.

## 2. Fill in POSTS.json (agent, once the URLs arrive)

- Joni sends the five post URLs (Share, then Copy link, e.g.
  `https://x.com/FatirZain12/status/<id>`).
- Replace the placeholder in `POSTS.json` with them, in this shape:
  `{"posts": ["https://x.com/FatirZain12/status/<id>", ...]}` — real post
  addresses only, never make.fun's, at most 15.
- Re-run the program twice and check the outputs are byte-identical:
  `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
- Commit the change locally (git identity is already set repo-local:
  Zain20 <aifitria1810@gmail.com>). Do not rewrite earlier history.

## 3. Create the GitHub repo, push, set About, submit (agent + Joni)

- Joni creates the public GitHub repository **afit1234/makefun-x-reposts-02**
  (public, created after the competition opened on 25 Nov 2026, 07:30 UTC).
  The repository name in the README badges assumes this name; if it ends up
  different, update the two badge URLs in `README.md` first and commit.
- Push this repository to it. Do not make it private, remove its license, or
  rewrite history so the submitted commit disappears before verification is
  complete.
- Set the repository's GitHub About **before** submitting: website on
  make.fun (the bounty page, https://make.fun/bounty/makefun-x-reposts-02)
  and the topic `makefun`. This can only be set after the repository exists,
  which is why it is recorded here instead of done now.
- Bundle the build transcripts and run the pre-submit checks from the kit
  directory (`~/workspace/makefun-makefun-x-reposts-02/makefun-x-reposts-02-kit/`):
  `node cli/makefun.mjs bundle --repo <this repository> --system-prompt <file> --effort <level> --out transcripts.tar.gz`
  then `node cli/makefun.mjs check --kit . --repo <this repository> --transcripts transcripts.tar.gz`
  (must be 0 failed). Note: the local `check` run during the build already
  passed the file checks; the only failure then was the missing transcripts
  bundle, which is expected until this step.
- Submit (exact shape from the kit's RULES.txt; the kit CLI signs the entry
  with the account's keypair):

  ```sh
  node cli/makefun.mjs submit --competition makefun-x-reposts-02 \
    --repo-url https://github.com/afit1234/makefun-x-reposts-02 \
    --commit <sha> \
    --title "Quotes that put make.fun's newest posts in front of more builders" \
    --bundle transcripts.tar.gz \
    --keypair ~/.makefun/makefun-keypair.json
  ```

- Verify with `node cli/makefun.mjs status --submission <id>` (must show
  submitted, immediate checks pass). The last submission before the deadline
  counts; a refused resubmission leaves the earlier entry counting.
- To add posts later (make.fun posted again), add the new addresses to
  `POSTS.json`, commit, and submit the whole list again before the deadline.

## Already done

- Repository created after the opening, git identity repo-local (Zain20).
- Kit `RULES.txt`, `starter/AGENT.md` and `starter/README.md` read in full.
- Play code fetched live (n=0): `makefun-gumdrop-trinket-husky`.
- Five newest pool posts identified live via FxTwitter (~22:40 UTC, 25 Nov
  2026); drafts written for each in `POST-DRAFT.md`.
- `main.ts` written by the builder in this session (with read-back/shape
  validation), run twice locally: both runs exit 0 and the two
  `out/POSTS.json` outputs are byte-identical to each other and to
  `POSTS.json`.
- `.makefun/owner.json` committed with the account's payout wallet
  `H8PZhw7hBEULH2YAzE1Gg2cYuewp3xk7eZpxoPsDZUYv`.
- README carries the three live make.fun badges and a link to the bounty
  page; every badge URL uses the concrete owner/repo, with no template
  placeholder left in any URL.
