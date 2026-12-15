# FinalSnap Privacy Policy

Last updated: December 15, 2026

FinalSnap is a Chrome extension for capturing full-page screenshots, restructuring screenshots, cleaning visual noise, and exporting images or PDFs. This policy explains what data FinalSnap processes, where that data is handled, and what choices users have.

## Core Privacy Promise

FinalSnap is designed so screenshot editing happens locally in the user's browser.

Screenshot image data is not uploaded to FinalSnap servers by the extension.

## Data Processed Locally

FinalSnap processes screenshot and editor data locally in the user's Chrome profile. This may include:

- Screenshot image data from the active tab after the user starts a capture.
- Local screenshot history, which may include the captured page URL, page title, capture time, image dimensions, and edited screenshot data.
- Editor actions, annotations, crop settings, cut-middle regions, erase areas, source-bar settings, date settings, PDF pagination settings, and export settings.
- Extension preferences such as language, default image format, JPEG/PDF quality, and PDF page settings.
- Trial status, limited local feature-use counters, and local license status used to decide whether Pro features are available.

This local data remains in the user's browser profile unless the user deletes it, clears extension data, or uninstalls FinalSnap.

## License Checks and Account Data

Opening the editor or Options can trigger an automatic license check, even without an account. Starting a trial requires a separate request. Turning off usage statistics leaves license checks enabled.

To check eligibility and prevent repeat trials, the extension can send an installation ID, extension version, trial times, feature-use counts and a trial token. It can also send two hashes. One comes from a random value stored with the installation. The other combines browser and operating system details, language, time zone, processor and memory information. The server can also hash the IP address and browser user agent together. These values can link related trial requests across installations.

Account, payment, tester and promotion features may also use the following information.

- Account ID and session token to verify a sign-in. Account links can contain sign-in details. Keep these links private.
- An optional account/contact email address if the user provides one for license lookup, beta access, tester access, support, Pro code delivery, or promotion reward review.
- Remaining Pro days, license status and reward status.
- Payment or subscription identifiers returned by the payment provider.
- Promotion claim details submitted by the user, such as the promotion platform, public post URL, requested reward days, account email, and claim notes.

This data is used only to verify Pro access, manage purchases or subscriptions, deliver codes to the registered account email, review promotion reward claims, provide beta or support access, and prevent abuse.

FinalSnap does not upload screenshot image data as part of license or promotion checks.

## Optional Product Analytics

Usage statistics are on by default. When the analytics service is available, FinalSnap can send product events to measure feature reliability and diagnose problems. These events may include the following information.

- A generated installation ID, session ID and event time. These identifiers can link events from the same installation.
- The extension version.
- Browser language, time zone, platform, and Chrome version.
- Key product events such as installation, update, capture success or failure, editor use, Cut Middle or Smart Erase confirmation, export, upgrade prompt, checkout click and uninstall feedback page visit. An export event alone does not prove that the file reached the device.
- Basic event properties such as output dimensions, number of screenshot tiles, export format, warning codes, or whether a capture was partial.

Statistics exclude screenshot pixels and page content. In version 0.3.396, diagnostic error messages can include a web address. With statistics enabled, the uninstall feedback page can receive the installation ID, extension version, language, time zone and platform in its URL.

FinalSnap does not collect continuous browsing history, keystrokes, mouse movements or a record of every click for analytics.

Server-side logs may derive coarse region information such as country, region, or city from hosting or CDN headers. FinalSnap does not need to store IP addresses for the analytics summary.

To disable usage statistics, turn them off in FinalSnap Options and save the change.

## Support and Feedback

Reporting an issue opens an email draft. Depending on the extension version, it may include the page title and URL, error or status text, installation ID, settings, and browser and device details.

Review the draft and remove private details before sending it. FinalSnap does not automatically attach screenshots or upload screenshot image data.

## Payments

Payment providers handle full card numbers and bank details.

FinalSnap may receive payment and subscription identifiers, checkout and subscription status, receipt details and billing links so that Pro access can be activated, refreshed, cancelled or restored. A provider may also supply a card brand, last four digits and expiration date.

## What FinalSnap Does Not Collect

FinalSnap does not intentionally collect:

- Passwords, security answers or personal identification numbers from the websites you capture.
- Full credit card numbers or full payment card details.
- Health information as a separate data category.
- Personal communications such as emails, text messages, or chats as a separate data category.
- Continuous browsing history or background browsing activity.
- Keystroke logging, mouse tracking, or continuous clickstream tracking for analytics.
- Screenshot image data on FinalSnap servers.

A screenshot may contain whatever visible webpage content the user chooses to capture. That screenshot content is processed locally by the extension unless the user separately chooses to share or send it outside FinalSnap.

## Chrome Permissions

FinalSnap uses Chrome permissions for the following features.

- `activeTab`: used only after the user starts a capture, so FinalSnap can access the currently active tab.
- `scripting`: used to inject the capture helper into the active tab after the user starts a capture, so the page can be measured, scrolled, captured, and restored.
- `offscreen`: used to combine captured screenshot tiles and prepare exports inside the extension context.
- `downloads`: used to save exported PDF or image files to the user's device.
- `storage` and `unlimitedStorage`: used to keep local settings, screenshot history, edited image data, export preferences, trial state, and license state.
- `contextMenus`: used to provide an optional right-click capture command.
- `favicon`: used to show the captured page's site icon in the optional browser-style source bar and local screenshot context.

Depending on the installed version, Chrome may show access to `https://finalsnap.cc/*` or `https://auth.finalsnap.cc/*` for FinalSnap services such as sign-in and license checks. This is separate from temporary access to the tab you choose to capture.

## Third-Party Services

FinalSnap may interact with these third-party services only when needed for the described product features:

- Chrome and Chrome extension APIs for capture, local storage, downloads, and extension UI.
- A payment provider such as Stripe if the user chooses to purchase paid features.
- An email provider if the user chooses to send support, feedback, beta, tester, or promotion emails.
- A license server for automatic access checks and a promotion server for reward requests.
- An analytics endpoint if usage statistics are enabled.

Screenshot image data is not sold, transferred to advertising networks, or uploaded by the extension to FinalSnap servers.

## Remote Code

FinalSnap does not load remote JavaScript or remote WebAssembly into the extension. Core screenshot capture, editing, restructuring, and export logic is packaged with the extension.

Communications with remote services, when enabled, are limited to feature access checks, payment/subscription status, promotion reward review, support, product analytics, or beta/tester workflows described in this policy.

## Data Sharing

FinalSnap does not sell personal data.

FinalSnap does not transfer user data to advertising platforms, data brokers, or information resellers.

FinalSnap does not use or transfer user data to determine creditworthiness or for lending purposes.

FinalSnap only shares or transfers data when needed to provide the extension's single purpose, manage Pro access, process payments, deliver support, prevent abuse, comply with law, or complete a user-requested action.

FinalSnap's use and transfer of information received from Google APIs follows the Chrome Web Store User Data Policy, including the Limited Use requirements.

## User Controls and Deletion

Users can control local FinalSnap data by:

- Deleting local screenshot history in FinalSnap when the feature is available.
- Clearing Chrome extension data.
- Removing or uninstalling the extension.
- Skipping optional account registration, support emails, purchases and promotion requests.
- Turning off usage statistics in FinalSnap Options and saving the change. License checks operate separately.

Users can request deletion of support, beta, tester, license, promotion, or analytics records associated with an account/contact email address or installation ID by contacting FinalSnap at the address below.

## Data Retention

Local screenshot history and extension settings remain in the user's Chrome profile until the user deletes them, clears browser extension data, or uninstalls FinalSnap.

License, payment-status, beta, tester, support, promotion, and analytics records may be retained as long as needed to provide access, resolve support requests, improve product reliability, prevent abuse, maintain business records, comply with legal obligations, or administer the relevant program.

## Children's Privacy

FinalSnap is not directed to children under 13 and does not knowingly collect personal information from children.

## Changes to This Policy

This privacy policy may be updated from time to time. The updated version will be posted on this page with a new "Last updated" date.

## Contact

For privacy questions, contact: finalsnapapp@gmail.com
