# Flanora AI changelog

This worktree holds the hand-written changelog for [Flanora AI](https://flanora-ai.becore.space/changelog). It uses the independent `changelog` branch of `Jyotibrat/HackByte-3.0`.

## Publication queue

[index.json](index.json) lists approved entries in display order, newest first. Only the [Flanora-v1 research release](entries/2026/2026-12-24-flanora-v1-release.md) has a verified publication date. The remaining entries are drafts based on website commits. Confirm their public dates before adding them to the index.

| Draft | Source commit |
| --- | --- |
| [Six floor plans, one rotating gallery](entries/2026/2026-12-22-showcase-gallery.md) | [5198519](https://github.com/Jyotibrat/HackByte-3.0/commit/5198519) |
| [Move between Flanora-v2 chapters](entries/2026/2026-12-22-v2-navigation.md) | [5198519](https://github.com/Jyotibrat/HackByte-3.0/commit/5198519) |
| [A closer look at Flanora-v1](entries/2026/2026-12-21-v1-evaluation.md) | [a2d8386](https://github.com/Jyotibrat/HackByte-3.0/commit/a2d8386) |
| [Inside the 2025 floor planning survey](entries/2026/2026-12-21-survey-paper.md) | [a2d8386](https://github.com/Jyotibrat/HackByte-3.0/commit/a2d8386) |
| [Clearer newsletter feedback](entries/2026/2026-10-21-newsletter-feedback.md) | [e234fac](https://github.com/Jyotibrat/HackByte-3.0/commit/e234fac) |

## Write an entry

1. Copy [the template](templates/entry.md) into `entries/YYYY/YYYY-MM-DD-short-stable-id.md`. Create the year folder when needed.
2. Use the public announcement date. Keep the ID unique and stable. Choose Product, Models, Research or Fixes for the category.
3. Write a short title and summary, followed by the full Markdown text. Omit a duplicate top-level heading. Use site-relative paths beginning with `/` or full HTTPS links.
4. Keep `link` and `action` together or remove both. Optional fields include `version` for releases and `art` for the existing website illustrations (`gallery` or `plan`).
5. Store new images in `assets/images/<entry-id>/`. Use relative Markdown paths from the entry file, include descriptive alt text and check image permissions.
6. Verify links, dates, version numbers and claims. Leave drafts out of the index. Files pushed to a public branch are still publicly readable, including drafts.

## Standalone validation

Use Node.js 22 or newer. From this folder run the following commands. The website checkout and deployment credentials are unnecessary.

```sh
npm ci --ignore-scripts
npm test
npm run validate
```

Install once and repeat installation when the lockfile changes. Tests exercise the validation rules. Validation reads the real archive, including drafts. Indexed dates must be no later than today in UTC. Keep the assets folder tracked even when empty.

The Validate changelog workflow runs these same checks on pushes and pull requests targeting changelog. Keep the workflow name and file path stable because the website uses both to identify successful runs.

## Publish

1. Add approved paths to index.json in newest-first order. Remove a path to withdraw an entry. Use X.Y.Z for version numbers.
2. Run `npm run validate` here to check all entries, including drafts.
3. Push to changelog. Every successful push validation requests a Vercel production build of main, even for draft-only changes. Pull requests validate without deploying.
4. Check GitHub Actions and Vercel for the result. Only indexed summaries, links and built-in illustrations appear on the site.

## Website integration

The default branch listens for successful push validations and calls the Vercel hook stored in the GitHub Actions secret `VERCEL_MAIN_DEPLOY_HOOK`. Target the main branch. The website uses `CHANGELOG_SOURCE=github` and a read-only `CHANGELOG_READ_TOKEN` in Vercel Production. Keep credentials out of this archive. Check Vercel for build completion after the hook succeeds.
