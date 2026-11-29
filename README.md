# Helix website

The source of [helixtech.app](https://helixtech.app): a static
[Astro](https://astro.build) site with a page for each Helix tool.

```sh
npm ci
npm run dev       # http://localhost:4321
npm run build     # into dist/
```

Tool details live in `src/data/tools.ts`; screenshots and icons in
`src/assets/tools/`. Release versions are read from GitHub at build time;
a `GITHUB_TOKEN` in `.env` keeps the dev server within the API limits.

Each page's share picture (the `og:image` under `/og/`) is drawn at build
time by `src/og/card.ts` from the site's own fonts and logo. The "What's new"
page and `/feed.xml` list the tools' releases, read from GitHub like the
versions.

Posts are Markdown files in `src/content/posts`, listed at `/posts/` and in
the feed. The file's name is the post's address, and its frontmatter is
described in `src/content.config.ts`. Two pictures in one paragraph sit side
by side, and a line of emphasis alone under a picture is its caption.

`@astrojs/sitemap` writes the sitemap; `public/robots.txt` points
to it.

The contact form and the footer's subscribe box post to
[Web3Forms](https://web3forms.com). Its access key, which is public by
design, comes from `PUBLIC_WEB3FORMS_KEY`: in `.env` locally and in a
repository variable of the same name for the build. Without it the contact
page offers the email address instead of a form, and the footer offers
GitHub instead of the box. Each address that subscribes arrives as an email;
nothing sends to the list by itself.

Search runs in the browser, over `/search.json`. That index comes from
`src/pages/search.json.ts`: the tools, posts and FAQ, plus a short list of
pages kept there by hand.

## Publishing

Every push to `main` builds the site in GitHub Actions and pushes the result
to the `deploy` branch. The server pulls that branch every two minutes and
switches to the new build in one step, so nothing on it accepts a push.

A new release of a tool reaches the site the same way: each tool repository
has a workflow that sends this repository a `tool-release` event when a
release is published, and the build runs on it. That workflow needs a token
that may write to this repository, kept in the tool repository's secrets as
`SITE_TOKEN`: a fine-grained personal access token for `helix-site` alone,
with contents read and write. A daily run catches releases that arrived
without the event. The workflow a tool repository needs is:

```yaml
name: Site
on:
  release:
    types: [published]
jobs:
  tell-the-site:
    runs-on: ubuntu-latest
    steps:
      - run: gh api repos/Commanderx-code/helix-site/dispatches -f event_type=tool-release -f "client_payload[repo]=$GITHUB_REPOSITORY"
        env:
          GH_TOKEN: ${{ secrets.SITE_TOKEN }}
```

The pages load no third-party scripts, fonts or images, so the server can
send a strict Content-Security-Policy. The one outside address is the form's
target, so `form-action` must allow `https://api.web3forms.com`. The web app
manifest, which gives a page saved to a phone's home screen its name and
icon, loads under `manifest-src`, so that must allow `'self'`.

One script is inline: `src/scripts/theme-boot.js`, which puts the chosen
theme on `<html>` before the first paint. The policy allows it by its hash,
so any change to that file, comments included, needs the new hash in the
server's `script-src` before the change is pushed:

```sh
openssl dgst -sha256 -binary src/scripts/theme-boot.js | base64
```

## HelixPack downloads

`/files/` lists public HelixPack releases from `src/data/files.ts`. On the VPS,
the [Caddyfile in `homelab`](https://github.com/Commanderx-code/homelab/blob/main/scripts/helix-vps/Caddyfile)
serves `/files/downloads/` from `/srv/helix/downloads`, which persists across
site deploys. Apply that Caddyfile change before listing the first pack.

1. Select the pack to publish and review redistribution rights for the bundled
   tools. The Full Pack entry uses `Helix.zip`, which wraps all 19 parts of the
   0.7.2 pack. Future public builds from `./helix pack --public` use the
   `helix-boot-<version>-<date>-public.zip` filename.
2. From the archive’s directory, generate or verify the matching checksum and
   get the exact size.

   ```sh
   pack=Helix.zip
   sha256sum "$pack" > "$pack.sha256"
   stat -c %s "$pack"
   ```

3. Check available disk space on the VPS. Stage the ZIP and checksum with
   temporary names in `/srv/helix/downloads`, then rename them to their final
   names after the transfer completes. Give Caddy read access. Keep each
   published filename tied to its original contents so downloads can resume.
4. Check both URLs and confirm the archive supports range requests with
   `curl -sSf -D - -o /dev/null -r 0-0 "https://helixtech.app/files/downloads/$pack"`.
   Expect `206 Partial Content`, a one-byte response body and the full file
   size in `Content-Range`. Check that the catalog entry in `src/data/files.ts`
   matches the uploaded filename, version, pack date (`YYYY-MM-DD`) and byte
   count before publishing the site.

## Standby pages

Two pages stand in for the site and are built with it, linked from nowhere
and kept out of search.

`/coming-soon/` announces something that is not out yet. Its words, and the
instant it counts down to, are in `src/data/soon.ts`; without a date it
says so instead of counting.

`/maintenance/` is what the server shows while the site is being worked on.
The switch is a file on the VPS: while `/srv/helix/MAINTENANCE` exists,
Caddy answers every page with it and a 503. Put a date in the file and the
page counts down to it:

```sh
echo 2026-11-01T03:00:00Z | sudo tee /srv/helix/MAINTENANCE   # on, back at that time
sudo touch /srv/helix/MAINTENANCE                              # on, no time given
sudo rm /srv/helix/MAINTENANCE                                 # off
```

No reload either way. The Caddyfile block that does this lives with the
server's config in the homelab repository.

## Checks

Two more workflows watch the site. Quality runs Lighthouse on every push and
pull request, once as a desktop and once as a phone on a slow connection,
against the thresholds in `lighthouserc.json` and `lighthouserc.mobile.json`,
and keeps both sets of reports as an artifact. Check links runs weekly: it builds the site, follows
every link on every page, local and external, and opens an issue labelled
"broken links" (or adds to the open one) when something stops answering.
Both can also be started by hand from the Actions tab.

Visitor numbers come from the server's access log, read by GoAccess on the
VPS; the site itself runs no analytics.

## License

The site's code is MIT licensed. Screenshots and logos belong to their
projects.
