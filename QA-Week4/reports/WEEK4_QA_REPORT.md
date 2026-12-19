# Ridgeview Website — Week 4 QA Report

**Task period:** 7–10 December 2026  
**Review artifact:** `ridgeview-week4.zip` supplied for this review  
**Scope:** Public Ridgeview pages and shared site assets only. TeachOS pages/assets and FlowPilot product code were excluded from inspection and modification.

## 1. Scope and method

Source-level review covered `index.html`, `about.html`, `apply.html`, `careers.html`, `community.html`, `contact.html`, `programs.html`, `schools-partnership.html`, `services.html`, `blog.html`, `assets/shared.css`, and `assets/shared.js`. Static checks were performed on local references and JavaScript syntax where available. Real browser/device testing, live Formspree delivery, and deployed-host routing were not performed in this environment and remain supervisor/student verification items.

## 2. Findings and changes

| ID | Area | Finding from source review | Change/status |
|---|---|---|---|
| QA-01 | Apply engagement | Apply entry points had no common event contract for analytics. | Added `ridgeviewTrack()` and delegated Apply-click tracking in `assets/shared.js`. |
| QA-02 | Application success | Successful application responses were not exposed through a consistent analytics event. | Added `submission_success` after a successful Formspree response in the shared application handler and careers-specific role form. |
| QA-03 | Data minimisation | Analytics could accidentally be implemented by collecting form values. | Tracking payload intentionally excludes name, email, phone, CV URL and free-text answers. |
| QA-04 | Responsive CSS | Existing shared CSS already defines breakpoints at 1024, 900, 768 and 480 pixels, with additional component breakpoints. | No speculative global CSS rewrite made; viewport checks remain to be run in browsers. |
| QA-05 | Form validation | Application forms use `novalidate` and custom JavaScript validation/reportValidity paths. | Confirm invalid and valid paths in browser; do not treat a client-side success state as proof of email delivery. |
| QA-06 | Home-page images | Three testimonial `<picture>` elements referenced image filenames not present in the supplied archive, and declared WebP MIME types for non-WebP files. | Corrected the three source/fallback paths to the existing PNG/JPEG assets and corrected MIME types. |

## 3. Tracking events

- `apply_button_click`: emitted for `[data-apply]`, `[data-rvj-apply]`, links beginning with `apply`, and `.apply-button` entry points.
- `submission_success`: emitted only after the Formspree response is successful in the shared application handler and careers-specific application handler.
- Events are pushed to `window.dataLayer` and dispatched as `ridgeview:analytics` browser events. A GTM/analytics container must be configured by the site owner to forward them to an approved analytics property.

## 4. Test status

| Test | Status | Evidence / next action |
|---|---|---|
| Source inspection of public pages/assets | Completed | ZIP source reviewed; excluded product areas were not opened. |
| Local asset/link reference scan | Passed | 10 public pages scanned; zero missing local references after allowing extensionless `.html` routes. |
| Duplicate HTML IDs | Passed | No duplicate IDs found in the 10 scanned public pages. |
| Shared JavaScript syntax | Passed | `node --check assets/shared.js` completed without syntax errors. |
| Apply-click event code path | Static implementation added | Verify in browser using `window.dataLayer` and the `ridgeview:analytics` event listener. |
| Successful submission event code path | Static implementation added | Submit a valid test application only with supervisor permission; confirm successful Formspree response. |
| JavaScript syntax | Run locally before commit | `node --check assets/shared.js`; inline scripts also require browser console review. |
| Desktop/tablet/mobile rendering | Not yet runtime-tested | Follow `WEEK4_TEST_CASES.md`; save actual screenshots in the evidence folders. |
| External Formspree delivery | Not tested | Requires network and an authorised test submission. |
| Deployed URL and extensionless routes | Not tested | Verify on the approved preview/production host; local file checks cannot prove host rewrite behaviour. |

## 5. Before/after evidence

The ZIP did not contain actual QA screenshots. Do not create simulated screenshots or label them as test evidence. Capture the original state before applying a fix and the corrected state after applying it, at the same viewport dimensions, and save them under:

- `QA-Week4/screenshots/before/`
- `QA-Week4/screenshots/after/`

Suggested filenames: `mobile-home-before.png`, `mobile-home-after.png`, `tablet-careers-before.png`, `tablet-careers-after.png`, `desktop-apply-before.png`, `desktop-apply-after.png`.

## 6. Branch and review controls

No Git remote, branch, commit, pull request, merge or deployment operation was performed. Apply the reviewed changes on the assigned working branch only. Confirm the branch with `git branch --show-current`, inspect `git diff`, run the test checklist, then commit and push. Open a pull request to the supervisor-designated base branch; do not merge.

## 7. Outstanding risks

1. Browser/device visual QA and screenshots are still required.
2. Analytics events are available locally through `dataLayer` and a custom event, but no analytics vendor/container configuration was present in the reviewed source. Owner approval and destination configuration are required.
3. External form delivery and live site routing need authorised runtime verification.
4. The archive includes unrelated TeachOS material; it was excluded from this Week 4 review and must not be modified.

**Honest outcome:** source-level tracking implementation and documentation are prepared. End-to-end QA is not yet complete until the outstanding runtime checks and screenshot evidence are supplied.
