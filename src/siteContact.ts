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
