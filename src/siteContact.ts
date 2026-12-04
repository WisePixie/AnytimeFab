// Shop contact details, kept in one place so every page shows the same thing.
// Shop line as listed on the Google Business Profile (owner rule 12/4: never the personal cell).
export const PHONE_DISPLAY = "(313) 306-7119";
export const PHONE_HREF = "tel:+13133067119";
export const EMAIL = "anytimefabllc@gmail.com";
export const EMAIL_HREF = `mailto:${EMAIL}`;
export const CITY = "Ferndale, MI";

// Quote requests: fixed subject so they are easy to find in the inbox.
const RFQ_SUBJECT = "Website RFQ - ";
const RFQ_BODY = [
  "Company:",
  "Name:",
  "Phone:",
  "",
  "What do you need made?",
  "Quantity:",
  "Material:",
  "Needed by (date):",
  "",
  "Please attach drawings, DXF, STEP files or photos.",
].join("\n");

export const RFQ_MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(
  RFQ_SUBJECT,
)}&body=${encodeURIComponent(RFQ_BODY)}`;

// Quote request for one Store product: subject "Website RFQ - <product name>".
export const productRfqMailto = (productName: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(
    `${RFQ_SUBJECT}${productName}`,
  )}&body=${encodeURIComponent(RFQ_BODY)}`;

// Waitlist sign-up for a "Coming soon" product: subject "Waitlist - <product name>".
export const waitlistMailto = (productName: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(
    `Waitlist - ${productName}`,
  )}&body=${encodeURIComponent(
    [
      `Please add me to the waitlist for: ${productName}`,
      "",
      "Name:",
      "What vehicle or use is it for?",
    ].join("\n"),
  )}`;

// ---------------------------------------------------------------------------
// Online quote form (/quote)
// ---------------------------------------------------------------------------
// FORM_ENDPOINT is EMPTY on purpose. While it is empty, the /quote form does
// not submit: it shows the email/call fallback instead, so nobody thinks a
// request was sent when it wasn't.
//
// To switch the form on (owner's OK first): create the form at the chosen
// form service, set it to email anytimefabllc@gmail.com, and paste the form's
// endpoint URL here, e.g. "https://usebasin.com/f/xxxxxxxxxxxx" (Basin).
// The form POSTs multipart/form-data with "Accept: application/json".
export const FORM_ENDPOINT = "";

// Field names the form service expects. Set for Basin (recommended 12/4).
// To swap services, change only these names and FORM_ENDPOINT.
//   Formspree: subject "subject", honeypot "_gotcha", files any name.
//   Web3Forms: subject "subject", honeypot "botcheck" (also needs access_key).
export const FORM_FIELDS = {
  // Email subject line. Basin's docs don't list a reserved subject field
  // (checked 12/4); this field still arrives with every submission so Chip can
  // search for "Website RFQ". Set the notification subject in the Basin
  // dashboard if needed.
  subject: "_subject",
  honeypot: "_gotcha", // Basin spam honeypot (hidden, must stay empty)
  files: "attachments[]", // Basin multiple-file upload field
  replyTo: "email",
} as const;

// Largest single file the form accepts (MB). Basin allows up to 100 MB per
// file, but plan storage is small (Starter 500 MB), so keep this modest.
export const MAX_FILE_MB = 25;

// File types the quote form accepts.
export const RFQ_FILE_TYPES = [
  ".dxf",
  ".dwg",
  ".step",
  ".stp",
  ".pdf",
  ".jpg",
  ".jpeg",
  ".png",
];
