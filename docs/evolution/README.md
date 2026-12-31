# The previous site

`public/v1/` is a static build of the portfolio as it was before the redesign. It is served at `/v1`.

- Source commit: `efa15a1e008700e34958d7b6aa7d4e3a806b197a` (`main`). The full code stays in git history.
- Changes made to the copy: routes live under `/v1`, the Chat page is removed, a link to the new
  site is added, and the Real Brokerage figure reads "retrieval accuracy".
- The resume PDF was removed from the copy, so the old Resume page cannot preview it, and
  links to the file lead to the new Resume page.

## Rebuild

From a checkout of the source commit with those changes applied:

```bash
npm ci
PUBLIC_URL=/v1 GENERATE_SOURCEMAP=false CI=false npm run build
# copy build/ to public/v1/
```

`v1.gif` and `v1-home.png` are recordings of the previous site.
