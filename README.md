# ML4EA Companion Portal

The companion portal for *Machine Learning for Engineering Applications*.

## Development

```bash
npm install
npm run dev
```

The production build is generated with `npm run build` and deployed to GitHub Pages through `.github/workflows/deploy.yml`.

## Public resources

- The book, author, chapter, learning, teaching, community, updates, and errata pages are public.
- The Application Examples page indexes 56 notebooks with authenticated browser, Google Colab, and personal-download access under the Restricted Educational Use Terms.
- Public discussions can be read by everyone; signed-in participants can start threads and reply. Teaching Practice discussions require verified instructor access.
- Corrections and reusable resource proposals use structured GitHub contribution forms and remain distinct from conversation on the discussion board.
- Supabase email-code authentication and reviewed instructor applications protect instructor-only resources.
- The instructor manual remains outside the public repository. Approved instructors can browse its protected online edition or request a short-lived signed PDF download.

See [`supabase/README.md`](supabase/README.md) for database, authentication,
administrator, deployment-variable, and protected-resource setup.

Book and instructor-manual source materials live outside this repository and are not modified by portal development.

## Daily backend health check

`Daily Supabase health check` runs at 16:23 UTC every day and can also be
started from Actions → Daily Supabase health check → Run workflow. It uses the
existing public Supabase repository variables to read the five public discussion
categories, verifies that no private category is returned, and retries failures
three times. It does not sign in, send email, write data, or access private files.
Failed runs are visible in Actions; email delivery follows each maintainer's
GitHub Actions notification settings. The job summary includes the outcome.

This activity may help avoid Supabase Free-plan inactivity pauses but is not an
uptime guarantee and cannot restore a paused project. GitHub also automatically
disables public-repository schedules after 60 days without repository activity;
check Actions periodically and use Enable workflow if needed. See
[GitHub's schedule policy](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/disable-and-enable-workflows).
