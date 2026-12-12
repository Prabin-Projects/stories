# Ek Thiyo website

`../website/` is the whole site: plain HTML/CSS/JS, no build step on Netlify.

## Publish on Netlify
The git repo (https://github.com/Prabin-Projects/stories) is this `ekthiyo-channel/` folder, but `.gitignore`
lets in only `website/`, `website-src/`, `netlify.toml` and `.gitignore`. Stories, audio and video stay local.

- **From GitHub (set up once):** Netlify → Add new site → Import from GitHub → `Prabin-Projects/stories`.
  Leave base directory and build command empty; `netlify.toml` at the repo root sets publish = `website`.
  After that, every push to `main` redeploys the site.
- **Without GitHub:** drag the `website` folder onto https://app.netlify.com/drop.

`_redirects` and `netlify.toml` send every path to `index.html`, so links like `/en/murkatta` work.

## Viewer feedback form (Netlify Forms)
Page: `/ne/feedback`, `/en/feedback`, `/hi/feedback`. Every story has a "suggest a correction" link that opens it
with the story already picked. Submissions go to Netlify as the form **story-feedback**.

One-time setup after the first deploy:
1. Netlify → your site → **Forms** → **Enable form detection**, then deploy again (Deploys → Trigger deploy, or drop the folder again).
2. **Site configuration → Forms → Form notifications → Add notification → Email notification**:
   event "New form submission", form `story-feedback`, your email address.
3. Submissions also stay listed under **Forms → story-feedback** (spam is filtered into its own tab).

Free plan: 100 submissions a month. Locally, `serve.py` saves test submissions to `website-src/local-form-submissions.log` instead.

## When a new video goes up on Ek Thiyo
The uploader (`youtube/ekthiyo_yt.py`) adds each video it schedules to `stories.json`; start at step 2 for those.
Corrections (length, date, title) go in `video-facts.json`, which wins over `stories.json`; `build.py` fills in lengths.

1. Add it to `stories.json` under `videos`, keyed by the story slug (the folder name without the number),
   with `id`, `title`, `release` (when it goes public) and `seconds` for `ne`, `en` and `hi`.
2. Run `python ekthiyo-channel/website-src/build.py`
3. From `ekthiyo-channel/`: `git add -A`, `git commit -m "Add <story> video"`, `git push`. Netlify redeploys.

New story folders in `stories/`, `ekthiyo-channel/stories/` or `ekthiyo-channel/uploads/` are picked up
automatically (text from the scripts, titles from UPLOAD.md, covers from `out/thumb-yt-<lang>.png`).
Genre (ghost / folk / legend) is set in `stories.json` → `genres`.

## Preview locally
`python ekthiyo-channel/website-src/serve.py` then open http://localhost:8787
