# GA4 event tracking report

Namaste India 24 sends analytics through the existing Google Tag Manager container (`GTM-W2XT2QBT`). This work does not create GA4 tags, triggers, or a GA4 property. The site pushes events to `window.dataLayer`. GTM can map those events to GA4.

Tracking is centralized in `src/lib/analytics.ts`. A listener in `src/components/AnalyticsListener.tsx` records clicks and client-side route changes. If `dataLayer` is missing, the helper creates the array and still does not throw, so buttons and forms keep working when GTM is blocked.

Personal data is not sent. Names, email addresses, phone numbers, WhatsApp message text, travel dates, traveller counts, and form messages are excluded. A value that looks like an email address or a phone number is dropped before the push. `page_path` is the pathname only, so query strings such as `?interest=Tour Rajasthan` are not included.

## Event names

| Event name | GA4 type | When it fires |
| --- | --- | --- |
| `page_view` | Recommended | Once after each client-side route change |
| `button_click` | Custom | Click on a button, navigation link, tour card, or other non-contact control |
| `generate_lead` | Recommended | Contact enquiry or newsletter subscription accepted by `/api/enquiry/` |
| `phone_click` | Custom | Click on a `tel:` link |
| `email_click` | Custom | Click on a `mailto:` link |
| `whatsapp_click` | Custom | Click on a WhatsApp link, or WhatsApp opened after a successful newsletter subscription |
| `social_click` | Custom | Click on Facebook, Instagram, Pinterest, or YouTube |

Every event also includes `page_path` and `page_location` (origin plus pathname, no query string). Unused parameters are set to `null` so an earlier click cannot leak into the next event. In GTM, send a parameter to GA4 only when its value is not null.

## GTM setup the client still needs to do

1. Keep the current All Pages tag for the first full page load. This site does not push `page_view` on that load, because GTM already records it (`gtm.js`, `gtm.dom`, `gtm.load`).
2. Add a GA4 Event tag whose trigger is the Custom Event `page_view`. Use it for client-side route changes only.
3. Do not also enable a History Change page-view trigger. Next.js changes the history on the same navigations, and both triggers would count those views twice.
4. Add Custom Event triggers for `button_click`, `generate_lead`, `phone_click`, `email_click`, `whatsapp_click`, and `social_click`.
5. Create Data Layer Variables for the parameters below and map them on the matching tags.

## Implemented events

Labels below are the current WordPress content. `button_id` stays stable if a label is edited. `button_name` follows the visible label.

| Event Name | Event Type | Page URL / Route | Section | Element / Button Name | Event Parameters | Trigger Condition |
| --- | --- | --- | --- | --- | --- | --- |
| page_view | Recommended | Every route after the first load in the tab | Site | Client-side navigation | page_path, page_location, page_title | Once when the Next.js route changes, after the document title updates. The first full load is left to GTM. |
| button_click | Custom | All pages | Header | Skip to content (`skip-to-content`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | All pages | Header | Open menu / Close menu (`header-menu-toggle`) | button_name, button_id, button_location, page_path, page_location | On click. The name is the action about to happen. |
| button_click | Custom | All pages | Header | Close menu backdrop (`header-menu-backdrop`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | All pages | Header | Home logo (`header-logo`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/` | Header navigation | Home (`header-nav-home`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/` | Header navigation | About Us (`header-nav-about-us`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/` | Header navigation | India Tours (`header-nav-india-tour`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/` | Header navigation | Nepal Tours (`header-nav-nepal-tour`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/` | Header navigation | Travel Gallery (`header-nav-our-gallery`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/` | Header navigation | Contact Us (`header-nav-contact-us`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | All pages except `/` | Header navigation | Home, About Us, India Tours, Nepal Tours, Travel Gallery, India Travel Journal (`header-nav-blogs`), Contact Us | button_name, button_id, button_location, page_path, page_location | On click. Inner pages use the inner WordPress menu, which adds India Travel Journal. |
| button_click | Custom | All pages | Header | Plan my tour (`header-cta`) | button_name, button_id, button_location, page_path, page_location | On click of the desktop header button |
| button_click | Custom | All pages | Header mobile menu | Plan my tour (`header-cta-mobile`) | button_name, button_id, button_location, page_path, page_location | On click of the menu copy of Plan my tour |
| phone_click | Custom | All pages | Header top bar | Call us (`header-phone`) | button_name, button_id, button_location, page_path, page_location | On click. The visible number is not sent. |
| button_click | Custom | `/` | Homepage hero | Explore our journeys (`home-hero-primary`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/` | Homepage hero | Create a custom trip (`home-hero-secondary`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/` | Homepage introduction | Meet our story (`home-intro-link`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/` | Homepage tours | Tour card image, one per journey (`tour-card-image-{slug}`) | button_name, button_id, button_location, tour_name, page_path, page_location | On click. `button_name` is “{tour} travel experience”. |
| button_click | Custom | `/` | Homepage tours | Tour card title (`tour-card-title-{slug}`) | button_name, button_id, button_location, tour_name, page_path, page_location | On click. `button_name` and `tour_name` are the tour name. |
| button_click | Custom | `/` | Homepage tours | View tour arrow (`tour-card-view-{slug}`) | button_name, button_id, button_location, tour_name, page_path, page_location | On click. `button_name` is “View {tour}”. |
| button_click | Custom | `/` | Homepage FAQ | Ask us anything (`home-faq-link`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/` | Homepage FAQ | What services does Namaste India 24 offer? | button_name, button_id, button_location, page_path, page_location | On click (expand or collapse) |
| button_click | Custom | `/` | Homepage FAQ | How do I book a service? | button_name, button_id, button_location, page_path, page_location | On click (expand or collapse) |
| button_click | Custom | `/` | Homepage FAQ | Do you offer customized tour packages? | button_name, button_id, button_location, page_path, page_location | On click (expand or collapse) |
| button_click | Custom | `/` | Homepage FAQ | Are your services available all over India? | button_name, button_id, button_location, page_path, page_location | On click (expand or collapse) |
| button_click | Custom | `/` | Homepage FAQ | Is customer support available 24/7? | button_name, button_id, button_location, page_path, page_location | On click (expand or collapse) |
| button_click | Custom | `/` | Homepage closing | Start planning (`home-closing-cta`) | button_name, button_id, button_location, page_path, page_location | On click |
| generate_lead | Recommended | `/` | Homepage newsletter | Subscribe (`newsletter-submit`) | form_name (`newsletter`), form_location, button_name, button_id, page_path, page_location | After `/api/enquiry/` accepts the subscription. The Subscribe click itself is not tracked. The email address is not sent. |
| whatsapp_click | Custom | `/` | Homepage newsletter | Newsletter WhatsApp (`newsletter-whatsapp`) | button_name, button_id, button_location, page_path, page_location | After a successful subscription, when the site opens WhatsApp. There is no separate WhatsApp button in this section. The message text is not sent. |
| button_click | Custom | `/india-tour/` | India Tours listing | Tour card image, title, and view arrow for Tour Rajasthan, Gujarat Heritage Safari, North India Trip, Royal India Journey | button_name, button_id, button_location, tour_name, page_path, page_location | On click. `button_location` is “India Tours listing”. Same three controls as the homepage cards. |
| button_click | Custom | `/nepal-tour/` | Nepal Tours listing | Tour card image, title, and view arrow for Grand India & Nepal and Tour India & Nepal | button_name, button_id, button_location, tour_name, page_path, page_location | On click. `button_location` is “Nepal Tours listing”. |
| button_click | Custom | Each tour URL below | Tour itinerary | Day row (`tour-day-1`, `tour-day-2`, …) | button_name, button_id, button_location, tour_name, page_path, page_location | On click (expand or collapse). `button_name` is the day summary from WordPress. Example on Tour Rajasthan: “Days 1–2 Arrival & Discovery in Delhi”. |
| button_click | Custom | Each tour URL below | Tour booking bar | Talk to a local expert (`tour-enquiry`) | button_name, button_id, button_location, tour_name, page_path, page_location | On click. This is the tour enquiry action. There is no separate Book Now button. |
| button_click | Custom | `/about-us/` | About closing | Plan my tour (`about-cta`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/about-me/` | Founder story | Start a conversation (`founder-cta`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/faq/` | FAQ introduction | Ask our team (`faq-cta`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/faq/` | FAQ page | What services does Namaste India 24 offer? | button_name, button_id, button_location, page_path, page_location | On click (expand or collapse) |
| button_click | Custom | `/faq/` | FAQ page | How do I book a service? | button_name, button_id, button_location, page_path, page_location | On click (expand or collapse) |
| button_click | Custom | `/faq/` | FAQ page | Do you offer customized tour packages? | button_name, button_id, button_location, page_path, page_location | On click (expand or collapse) |
| button_click | Custom | `/faq/` | FAQ page | Are your services available all over India? | button_name, button_id, button_location, page_path, page_location | On click (expand or collapse) |
| button_click | Custom | `/faq/` | FAQ page | Is customer support available 24/7? | button_name, button_id, button_location, page_path, page_location | On click (expand or collapse) |
| button_click | Custom | `/faq/` | FAQ page | What payment methods do you accept? | button_name, button_id, button_location, page_path, page_location | On click (expand or collapse) |
| button_click | Custom | `/faq/` | FAQ page | Can I modify or cancel my booking? | button_name, button_id, button_location, page_path, page_location | On click (expand or collapse) |
| phone_click | Custom | `/contact-us/` | Contact details | Call us (`contact-phone`) | button_name, button_id, button_location, page_path, page_location | On click. The visible number is not sent. |
| email_click | Custom | `/contact-us/` | Contact details | Email us (`contact-email`) | button_name, button_id, button_location, page_path, page_location | On click. The visible email address is not sent. |
| generate_lead | Recommended | `/contact-us/` | Contact form | Send one enquiry (`contact-enquiry-submit`) | form_name (`contact_enquiry`), form_location, button_name, button_id, enquiry_type, tour_name, page_path, page_location | After `/api/enquiry/` accepts the enquiry. Not on the Submit click, and not when Turnstile or the API rejects it. `enquiry_type` is the selected category (General enquiry, Tailor-made tour, Tour enquiry, Group booking, or Transport or hotel). `tour_name` is included only when the journey field is still the tour name that the tour page placed in the link. Typed personal details are not sent. |
| whatsapp_click | Custom | `/contact-us/` | Contact form thank-you | Continue on WhatsApp (`contact-whatsapp`) | button_name, button_id, button_location, page_path, page_location | On click, only after a successful enquiry. The prefilled WhatsApp message is not sent. |
| button_click | Custom | `/contact-us/` | Contact form thank-you | Send another enquiry (`contact-another`) | button_name, button_id, button_location, page_path, page_location | On click. This does not submit the form. |
| button_click | Custom | `/blogs/` | Travel journal | Journal card image (`journal-card-image-{slug}`) | button_name, button_id, button_location, page_path, page_location | On click. Current article: “Nepal Trip Planning Guide: Best Destinations, Experiences, Packages, and Travel Tips” (`nepal-trip-planning-guide`). |
| button_click | Custom | `/blogs/` | Travel journal | Journal card title (`journal-card-title-{slug}`) | button_name, button_id, button_location, page_path, page_location | On click. `button_name` is the article title. |
| button_click | Custom | `/blogs/` | Travel journal | Read the full guide (`journal-card-read-{slug}`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/nepal-trip-planning-guide/` and future article URLs | Article hero | Travel journal (`article-back`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/nepal-trip-planning-guide/` and future article URLs | Article sidebar | Start planning (`article-sidebar-cta`) | button_name, button_id, button_location, page_path, page_location | On click. The label comes from the article sidebar in WordPress. |
| button_click | Custom | Article URLs | Article content | Links inside the WordPress article HTML | button_name, button_id, button_location, page_path, page_location | On click. `button_location` is “Article content”. A `tel:`, `mailto:`, or WhatsApp href in that HTML uses `phone_click`, `email_click`, or `whatsapp_click` instead, without the address or message. |
| button_click | Custom | `/our-gallery/` | Gallery | Each gallery image (`gallery-image-1`, `gallery-image-2`, …) | button_name, button_id, button_location, page_path, page_location | On click. `button_name` is the image alt text. |
| button_click | Custom | `/our-gallery/` | Gallery lightbox | Close image button (`gallery-close`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/our-gallery/` | Gallery lightbox | Lightbox backdrop (`gallery-lightbox`) | button_name, button_id, button_location, page_path, page_location | On click of the backdrop. Clicking the photograph does not fire this event and does not close the lightbox. |
| button_click | Custom | `/terms-and-conditions/` and `/privacy-policy/` | Legal sidebar | Terms & Conditions (`legal-nav-terms-and-conditions`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/terms-and-conditions/` and `/privacy-policy/` | Legal sidebar | Privacy Policy (`legal-nav-privacy-policy`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/terms-and-conditions/` and `/privacy-policy/` | Legal sidebar | Contact us (`legal-contact`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | `/terms-and-conditions/` and `/privacy-policy/` | Legal content | Links inside the WordPress legal HTML | button_name, button_id, button_location, page_path, page_location | On click. `button_location` is “Legal content”. Contact links in that HTML follow the phone, email, WhatsApp, and social rules above. |
| button_click | Custom | Unmatched URL | 404 | Return home (`not-found-home`) | button_name, button_id, button_location, page_path, page_location | On click |
| social_click | Custom | All pages | Social strip | Facebook (`social-facebook`) | button_name, button_id, button_location, social_network, page_path, page_location | On click |
| social_click | Custom | All pages | Social strip | Instagram (`social-instagram`) | button_name, button_id, button_location, social_network, page_path, page_location | On click |
| social_click | Custom | All pages | Social strip | Pinterest (`social-pinterest`) | button_name, button_id, button_location, social_network, page_path, page_location | On click |
| social_click | Custom | All pages | Social strip | YouTube (`social-youtube`) | button_name, button_id, button_location, social_network, page_path, page_location | On click |
| button_click | Custom | All pages | Footer | Home logo (`footer-logo`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | All pages | Footer explore | About Us (`footer-explore-about-us`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | All pages | Footer explore | India Tours (`footer-explore-india-tour`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | All pages | Footer explore | Nepal Tours (`footer-explore-nepal-tour`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | All pages | Footer explore | Gallery (`footer-explore-our-gallery`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | All pages | Footer company | Meet Sunny (`footer-company-about-me`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | All pages | Footer company | Travel journal (`footer-company-blogs`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | All pages | Footer company | Frequently Asked Questions (`footer-company-faq`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | All pages | Footer company | Contact Us (`footer-company-contact-us`) | button_name, button_id, button_location, page_path, page_location | On click |
| phone_click | Custom | All pages | Footer | Call us (`footer-phone`) | button_name, button_id, button_location, page_path, page_location | On click. The visible number is not sent. |
| email_click | Custom | All pages | Footer | Email us (`footer-email`) | button_name, button_id, button_location, page_path, page_location | On click. The address is not sent. |
| button_click | Custom | All pages | Footer legal | Terms & Conditions (`footer-legal-terms-and-conditions`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | All pages | Footer legal | Privacy Policy (`footer-legal-privacy-policy`) | button_name, button_id, button_location, page_path, page_location | On click |
| button_click | Custom | All pages | Floating | Back to top (`back-to-top`) | button_name, button_id, button_location, page_path, page_location | On click |

### Tours currently on the homepage

These six journeys are the homepage tour cards. The same card events fire on the category page listed in the last column.

| Tour name | Tour URL | Also listed on |
| --- | --- | --- |
| Grand India & Nepal | `/tour-india-rajasthan-nepal-30-days/` | `/nepal-tour/` |
| Tour India & Nepal | `/tour-india-nepal-22-days/` | `/nepal-tour/` |
| Tour Rajasthan | `/tour-rajasthan-22-days/` | `/india-tour/` |
| Gujarat Heritage Safari | `/tour-india-gujarat-22-days/` | `/india-tour/` |
| North India Trip | `/north-india-trip-22-days/` | `/india-tour/` |
| Royal India Journey | `/tour-india-15-days/` | `/india-tour/` |

India Tours and Nepal Tours in the header and footer are the destination links. There is no separate destination-card component.

## Controls that are not tracked

| Control | Reason |
| --- | --- |
| Book Now | The site has no Book Now button. The tour enquiry control is “Talk to a local expert” on the tour booking bar, and it is tracked. |
| Floating WhatsApp button | The site has no floating WhatsApp button. WhatsApp is tracked on the contact thank-you link and when a successful newsletter subscription opens WhatsApp. |
| Separate experience buttons | There is no experience section with its own buttons. The tour-card image is the experience control. Its accessible name is “{tour} travel experience”, and that click is tracked with `tour_name`. |
| Homepage “Why travel with us” tiles and guest reviews | These are text, not links or buttons. |
| Contact “Visit us” address | This is text, not a link. |
| Submit clicks that do not succeed | Contact and newsletter events wait until `/api/enquiry/` returns success. A failed security check or a failed save does not push `generate_lead`. |
| Future article and legal HTML links, as a fixed list | Those links are tracked when clicked, but their labels live in WordPress HTML, so they cannot be listed as fixed button ids. The listener names them from the visible text and refuses email addresses and phone numbers. |

## Verification

Checked on the local dev server at `http://localhost:3000`. Production was not modified or deployed.

- On the first homepage load, `dataLayer` contained `gtm.js`, `gtm.dom`, and `gtm.load` only. The site did not add a second `page_view`.
- A click on Explore our journeys pushed one `button_click` with `button_id` `home-hero-primary`, `button_name` “Explore our journeys”, `button_location` “Homepage hero”, and `page_path` `/`.
- FAQ, tour-card, header phone, footer phone, footer email, and Facebook clicks each pushed one event. Phone and email events used the names “Call us” and “Email us”. The dataLayer JSON did not contain the phone number or an email address.
- Facebook pushed `social_click` with `social_network` “Facebook”.
- Opening Tour Rajasthan from the homepage pushed one `page_view` for `/tour-rajasthan-22-days/` with the tour page title. A second view was not pushed for that same navigation.
- The first itinerary row pushed `button_click` with `tour_name` “Tour Rajasthan”.
- “Talk to a local expert” pushed `button_click` with `button_id` `tour-enquiry` and `tour_name` “Tour Rajasthan”, then one `page_view` for `/contact-us/`. The `interest` query string was not in `page_path` or `page_location`.
- After the title-timing fix, “Create a custom trip” produced one `page_view` with `page_title` “Contact Us \| Namaste India 24” and `page_path` `/contact-us/`.
- A direct call of `pushToDataLayer` confirmed that a caller-supplied path is ignored, a phone number passed as `button_name` is removed, and a following event does not keep the previous `tour_name` or `form_name`.
- `generate_lead` was not fired against the live enquiry API. That request would email the team and depends on Turnstile. The push sits after a successful API response in both forms, and the payload builder was checked with the contact and newsletter parameter sets.
