# Week 4 Cross-Device Test Cases

Run against the approved preview URL or local server. Record browser, device, viewport, date, tester and result for each run.

| ID | Page / feature | Viewport | Steps | Expected result | Result |
|---|---|---:|---|---|---|
| T01 | Home layout | 1366×768 | Open home; inspect hero, sections, footer | No clipping, overlap or horizontal scrollbar | Not run |
| T02 | Home layout | 768×1024 | Open home; inspect columns and images | Content reflows; images remain within containers | Not run |
| T03 | Home layout | 390×844 | Open home; scroll full page | Text readable; no horizontal overflow | Not run |
| T04 | Mobile navigation | 390×844 | Open menu; follow Home/About/Programs/Contact; use back | Menu opens/closes; destinations load; no stuck page lock | Not run |
| T05 | Desktop navigation | 1366×768 | Follow each primary navigation link and dropdown | Correct page/section loads | Not run |
| T06 | Apply entry tracking | Desktop and mobile | Open DevTools; click each Apply entry point | `apply_button_click` appears once in `window.dataLayer` per click | Not run |
| T07 | Apply required fields | 390×844 | Submit application with required fields empty | Browser/custom validation blocks submission and identifies fields | Not run |
| T08 | Apply email validation | 390×844 | Enter malformed email and submit | Invalid email is rejected | Not run |
| T09 | Application success tracking | Desktop | Use supervisor-approved test details and submit | On successful Formspree response, `application_submission_success` appears once | Not run |
| T10 | Application network failure | Desktop | Use approved test environment with network blocked | Clear failure message; no success event | Not run |
| T11 | Contact form | Desktop/mobile | Test empty, invalid and valid fields | Validation works; status communicates success/failure | Not run |
| T12 | Images/assets | All viewports | Inspect images and browser Network/Console | No broken local assets; images scale without overflow | Not run |
| T13 | Console/errors | All viewports | Reload each public page; inspect Console | No uncaught JavaScript errors or failed local resources | Not run |
| T14 | Footer/internal links | Mobile | Open footer links | Links remain tappable and route correctly | Not run |

## Test evidence record

For each test, record: test ID, pass/fail/block, actual result, browser/device, viewport, screenshot filename, issue ID and retest status. Never mark a test passed without running it.
