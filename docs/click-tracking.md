# Click tracking: Apply buttons and form submissions

This explains what the website now records, and what needs to happen before the Data Analyst can see the numbers.

## What is tracked

The script is `assets/track.js`. It is loaded on every page that has the site menu.

It records four events:

- `apply_click`: someone clicks an Apply or Enroll button. This covers the "Apply now" buttons on the careers role cards, "Send Application" on the careers page, the "Apply now" buttons on the course cards (homepage and programs page), "Enroll in a Program", and any link to the apply page.
- `form_submit`: someone fills in a form correctly and presses submit. Forms that fail validation are not counted.
- `form_submit_success`: the form was received (Formspree accepted it).
- `form_submit_error`: the form did not go through, because of a server error or no internet.

Each event comes with these details:

- `page`: the page it happened on, e.g. `careers`, `programs`, `index`.
- `apply_type`: `job` or `course` (Apply clicks only).
- `apply_item`: which role or course, e.g. `data-analyst-intern`, `swe`, `uiux`, or `general` (Apply clicks only).
- `button_text`: the words on the button, e.g. `Apply now`.
- `button_location`: the section the button sits in, if it has an id.
- `form_name`: which form. One of `Careers: Internship Application` (careers page), `Course Application` (course forms), `Job Application` (apply page and job pop-up), `contactForm` (contact page) or `newsletter-form` (Insights page).
- `form_item`: the role or course chosen in the form, if it has one.
- `error_type`: `server_500`, `network`, etc. (errors only).

No personal details are recorded. Names, emails, phone numbers and messages are never collected.

The forms covered are the contact form, the newsletter signup (Insights page), the careers application, the job application pop-up and apply page, and the course application form.

## What is needed before the numbers show up

The website does not have Google Analytics yet. Until it does, events are prepared in the browser but not sent anywhere.

To turn it on:

1. Someone with access to the company Google account creates a Google Analytics 4 property for ridgeviewinnovations.com, then copies its Measurement ID (it looks like `G-XXXXXXXXXX`).
2. Add the standard GA4 tag to the `<head>` of every page, replacing the ID:

   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-XXXXXXXXXX');
   </script>
   ```

   No change to `track.js` is needed. It sends its events to GA4 automatically once the tag is there.
   If the company uses Google Tag Manager instead, the events are already in `dataLayer`, so they can be picked up with a Custom Event trigger for each event name.
3. In GA4, go to Admin, then Events, and mark `apply_click` and `form_submit_success` as key events.
4. Go to Admin, then Custom definitions, and add event-scoped dimensions for `apply_type`, `apply_item`, `form_name` and `page`, so they can be used in reports.

Adding analytics may also mean adding a cookie notice to the site. That is a decision for the company.

## Useful measures for the Data Analyst

- Apply click rate: `apply_click` divided by page views of the careers and programs pages.
- Completion rate: `form_submit_success` divided by `apply_click`, per role or course. This shows how many people who start an application actually send it.
- Failure rate: `form_submit_error` divided by `form_submit`.
- Most popular roles and courses: `apply_click` broken down by `apply_item`.

## Checking that it works

Add `?track_debug=1` to any page address, e.g. `https://ridgeviewinnovations.com/careers?track_debug=1`. Open the browser console (right-click, then Inspect, then Console). Each event is printed there as it happens.
