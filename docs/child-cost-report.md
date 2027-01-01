# The emailed plan on /cost-of-raising-a-child/

The page posts the parent's choices to `/api/child-cost-report`. The function makes the PDF and sends it through MSG91. Previews never send email.

## Set up once, before merging

1. **MSG91: check the domain.** In MSG91, open Email, then Domains. Use a verified subdomain such as `mail.nuberry.in`, not `nuberry.in`, so these emails don't affect the founders' own mailboxes.
2. **MSG91: make the template.** Create an email template with the subject and HTML in `docs/child-cost-report-email.html`. It needs five variables with exactly these names: `CHOICES`, `TOTAL`, `RISING`, `RATE`, `MONTHLY`. The file writes them as `##TOTAL##`. If MSG91's editor shows another style, use its style and keep the names.
3. **MSG91: check the authkey.** If IP security is on for the key, turn it off for this key or the email will be refused, because Netlify doesn't send from one fixed address. Use a separate key for this, so it can be cancelled on its own.
4. **Netlify: add the settings.** Project configuration, then Environment variables. Mark the authkey as secret. Never put it in this repo, which is public.

| Name | Value |
| --- | --- |
| `MSG91_AUTHKEY` | the authkey |
| `MSG91_TEMPLATE_ID` | the template's ID |
| `MSG91_DOMAIN` | the verified domain, for example `mail.nuberry.in` |
| `MSG91_FROM_EMAIL` | the sender, for example `plans@mail.nuberry.in` |

Environment variables only reach the site on its next deploy. If they are missing, the form says plans can't be sent right now.

## Limits

- 5 tries in 3 minutes from one internet connection (Netlify rate limit).
- 3 plans a day to one email address (Netlify Blobs, stored as a keyed hash).

## If emails don't arrive

Look at the function's log in Netlify (Logs, Functions, `child-cost-report`). Every failure logs a line starting `report:`. Then look at MSG91's email logs.

## Fonts

`src/lib/pdfAssets.js` holds Figtree and Baloo 2, cut down to basic Latin and ₹, and the white wordmark. A new character in the PDF, such as an accent, needs the fonts cut again.
