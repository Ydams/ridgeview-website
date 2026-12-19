# Apply Click and Application Submission Tracking

## Events

### `apply_button_click`
Fires when a user activates a supported Apply entry point: `[data-apply]`, `[data-rvj-apply]`, an anchor whose href begins with `apply`, or `.apply-button`.

Properties: `event`, `page_path`, `event_time`, `apply_entry_point`.

### `submission_success`
Fires only after a successful Formspree HTTP response in the shared application handler or careers-specific application handler.

Properties: `event`, `page_path`, `event_time`, `form_name`, and a role label where available.

## Data flow

Each event is:
1. Added to `window.dataLayer` for an approved Google Tag Manager integration.
2. Dispatched as a `ridgeview:analytics` CustomEvent for browser-level QA or another approved integration.

Example QA listener:

```javascript
window.addEventListener('ridgeview:analytics', function (event) {
  console.log('Ridgeview analytics event:', event.detail);
});
console.table(window.dataLayer || []);
```

## Privacy and configuration

No applicant name, email address, telephone number, CV/portfolio URL, or free-text response is included. The site owner/Data Analyst must approve the analytics destination, configure GTM or another analytics integration, and verify consent/privacy requirements before forwarding events externally. A click is not an application; a successful submission event is emitted only after the form provider responds successfully.

## Verification

- Click an Apply entry point and confirm one `apply_button_click` event.
- Submit an invalid form and confirm no success event.
- Submit an authorised valid test form and confirm one `submission_success` event only after a successful provider response.
- Simulate a provider/network failure and confirm no success event is emitted.
