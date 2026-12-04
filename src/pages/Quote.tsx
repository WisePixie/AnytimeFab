import { useEffect, useRef, useState, type FormEvent } from "react";
import { MailIcon, PhoneIcon, CheckCircleIcon, AlertCircleIcon } from "lucide-react";
import {
  EMAIL,
  EMAIL_HREF,
  FORM_ENDPOINT,
  FORM_FIELDS,
  MAX_FILE_MB,
  PHONE_DISPLAY,
  PHONE_HREF,
  RFQ_FILE_TYPES,
  RFQ_MAILTO,
} from "../siteContact";

const MATERIALS = [
  "Carbon steel",
  "Stainless steel",
  "Aluminum",
  "Non-metal (acrylic, wood, leather, etc.)",
  "Not sure, recommend one",
];
const FINISHES = ["Raw", "Powder coat (color in description)", "Other", "Not sure"];
const DELIVERY = [
  "Pickup in Ferndale",
  "Ship to me",
  "On-site (mobile welding)",
  "Not sure yet",
];
const INDUSTRIES = [
  "Automotive / Tier 1 supplier",
  "Equipment OEM / machine builder",
  "Trailer, RV or specialty vehicle",
  "Plant maintenance",
  "Commercial contractor",
  "Sign / enclosure / HVAC",
  "Racing & performance",
  "Inventor / hobbyist",
  "Other",
];
const HEARD_ABOUT = [
  "Google search",
  "Google Maps",
  "Facebook",
  "Instagram",
  "Referral",
  "Email from us",
  "Saw our work",
  "Other",
];

type Errors = Partial<Record<"name" | "email" | "description" | "files", string>>;
type SendState = "idle" | "sending" | "success" | "error";

const inputClass =
  "w-full border border-light rounded px-4 py-3 text-primary bg-white focus:outline-none focus:ring-2 focus:ring-accent";
const labelClass = "block font-medium text-primary mb-2";

const FieldError = ({ id, msg }: { id: string; msg?: string }) =>
  msg ? (
    <p id={id} className="text-sm text-red-700 mt-1" role="alert">
      {msg}
    </p>
  ) : null;

export const Quote = () => {
  useEffect(() => {
    document.title = "Get a Quote | Anytime Fab, Ferndale, MI";
  }, []);

  const formOn = FORM_ENDPOINT.trim() !== "";
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [subject, setSubject] = useState("Website RFQ - ");
  const [state, setState] = useState<SendState>("idle");

  const updateSubject = () => {
    const f = formRef.current;
    if (!f) return;
    const company = (f.elements.namedItem("company") as HTMLInputElement).value.trim();
    const name = (f.elements.namedItem("name") as HTMLInputElement).value.trim();
    setSubject(`Website RFQ - ${company || name}`);
  };

  const validate = (f: HTMLFormElement): Errors => {
    const e: Errors = {};
    const val = (n: string) =>
      (f.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement).value.trim();
    if (!val("name")) e.name = "Please enter your name.";
    const email = val("email");
    if (!email) e.email = "Please enter your email so we can send the quote.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "That email address doesn't look right. Please check it.";
    if (!val("description"))
      e.description = "Tell us a little about the part: what it is and what it does.";
    const fileInput = f.elements.namedItem(FORM_FIELDS.files) as HTMLInputElement;
    const files = Array.from(fileInput?.files ?? []);
    const badType = files.find(
      (file) => !RFQ_FILE_TYPES.some((ext) => file.name.toLowerCase().endsWith(ext)),
    );
    const tooBig = files.find((file) => file.size > MAX_FILE_MB * 1024 * 1024);
    if (badType)
      e.files = `"${badType.name}" isn't a file type we accept. Use DXF, DWG, STEP/STP, PDF, JPG or PNG, or email it to us.`;
    else if (tooBig)
      e.files = `"${tooBig.name}" is over ${MAX_FILE_MB} MB. Please email large files to ${EMAIL}.`;
    return e;
  };

  const handleSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (!formOn) return; // No endpoint yet: never pretend to send.
    const f = ev.currentTarget;
    updateSubject();
    const found = validate(f);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      (f.querySelector(`[data-field="${first}"]`) as HTMLElement | null)?.focus();
      return;
    }
    setState("sending");
    try {
      const data = new FormData(f);
      const company = String(data.get("company") ?? "").trim();
      const name = String(data.get("name") ?? "").trim();
      data.set(FORM_FIELDS.subject, `Website RFQ - ${company || name}`);
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data, // multipart/form-data; the browser sets the boundary
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setState("success");
      f.reset();
      setSubject("Website RFQ - ");
    } catch {
      setState("error");
    }
  };

  const errProps = (key: keyof Errors) => ({
    "data-field": key,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });

  return (
    <main className="pt-20">
      <section className="section-padding bg-light">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold text-primary mb-6">Get a Quote</h1>
          <p className="text-lg text-secondary max-w-2xl">
            Got a part, a print or a problem? Send it over. We'll review it,
            ask about anything that needs a question, and quote it with a real
            lead time.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto grid lg:grid-cols-3 gap-12">
          {/* Side panel */}
          <aside className="lg:order-2 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-2">
                What helps us quote fast
              </h2>
              <div className="w-20 h-1 bg-accent mb-4"></div>
              <ul className="list-disc pl-6 space-y-2 text-secondary">
                <li>Your file: DXF, STEP, PDF print, or photos of the part</li>
                <li>Quantity, material and thickness</li>
                <li>Finish (raw, powder coat, other)</li>
                <li>The date you need it</li>
                <li>
                  No drawing? Send photos and rough dimensions. We can scan the
                  part and reverse engineer it.
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-primary mb-2">
                How it works
              </h2>
              <div className="w-20 h-1 bg-accent mb-4"></div>
              <ol className="space-y-3 text-secondary">
                <li>
                  <span className="font-semibold text-primary">
                    1. Send your files.
                  </span>{" "}
                  DXF, STEP or a print, plus quantity, material, finish and the
                  date you need it.
                </li>
                <li>
                  <span className="font-semibold text-primary">
                    2. Get a straight quote.
                  </span>{" "}
                  We review the part, ask about anything that needs a question,
                  and quote it with a real lead time.
                </li>
                <li>
                  <span className="font-semibold text-primary">
                    3. Parts in hand.
                  </span>{" "}
                  Cut, formed, welded and finished. Need it on-site? We bring
                  the welder.
                </li>
              </ol>
            </div>
            <div className="text-secondary">
              <p className="mb-2">Rather talk it through?</p>
              <p>
                Call{" "}
                <a href={PHONE_HREF} className="text-accent hover:underline">
                  {PHONE_DISPLAY}
                </a>{" "}
                or email{" "}
                <a href={EMAIL_HREF} className="text-accent hover:underline">
                  {EMAIL}
                </a>
                .
              </p>
              <p className="mt-2 text-sm">Monday - Friday: 6am - 5pm</p>
            </div>
          </aside>

          {/* Form */}
          <div className="lg:col-span-2 lg:order-1 bg-white p-6 md:p-8 rounded-lg shadow-sm border border-light">
            {state === "success" ? (
              <div className="text-center py-12" role="status">
                <CheckCircleIcon className="h-12 w-12 text-accent mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-primary mb-3">
                  Got it, thanks.
                </h2>
                <p className="text-secondary max-w-md mx-auto">
                  Your request is in. We'll follow up with questions or a
                  quote. If it's urgent, call{" "}
                  <a href={PHONE_HREF} className="text-accent hover:underline">
                    {PHONE_DISPLAY}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                encType="multipart/form-data"
                className="space-y-6"
              >
                {/* Hidden fields for the form service */}
                <input type="hidden" name={FORM_FIELDS.subject} value={subject} />
                <div
                  aria-hidden="true"
                  style={{ position: "absolute", left: "-10000px", top: "auto" }}
                >
                  <label>
                    Leave this empty
                    <input
                      type="text"
                      name={FORM_FIELDS.honeypot}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </label>
                </div>

                <p className="text-sm text-secondary">
                  Fields marked * are required.
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      className={inputClass}
                      onBlur={updateSubject}
                      {...errProps("name")}
                    />
                    <FieldError id="name-error" msg={errors.name} />
                  </div>
                  <div>
                    <label htmlFor="company" className={labelClass}>
                      Company
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="or Personal"
                      className={inputClass}
                      onBlur={updateSubject}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email *
                    </label>
                    <input
                      id="email"
                      name={FORM_FIELDS.replyTo}
                      type="email"
                      autoComplete="email"
                      className={inputClass}
                      {...errProps("email")}
                    />
                    <FieldError id="email-error" msg={errors.email} />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelClass}>
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="description" className={labelClass}>
                    Part description *
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={5}
                    placeholder="What is it, what does it do, any key dimensions"
                    className={inputClass}
                    {...errProps("description")}
                  />
                  <FieldError id="description-error" msg={errors.description} />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="quantity" className={labelClass}>
                      Quantity
                    </label>
                    <input
                      id="quantity"
                      name="quantity"
                      type="text"
                      placeholder="e.g. 1 prototype, 10, 500/yr"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="material" className={labelClass}>
                      Material
                    </label>
                    <select id="material" name="material" className={inputClass} defaultValue="">
                      <option value="">Choose one</option>
                      {MATERIALS.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="thickness" className={labelClass}>
                      Thickness
                    </label>
                    <input
                      id="thickness"
                      name="thickness"
                      type="text"
                      placeholder='e.g. 14 ga, 1/8", 0.250" or Not sure'
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="finish" className={labelClass}>
                      Finish / powder coat
                    </label>
                    <select id="finish" name="finish" className={inputClass} defaultValue="">
                      <option value="">Choose one</option>
                      {FINISHES.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="needed_by" className={labelClass}>
                      Needed by
                    </label>
                    <input
                      id="needed_by"
                      name="needed_by"
                      type="date"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="delivery" className={labelClass}>
                      Ship or pickup
                    </label>
                    <select id="delivery" name="delivery" className={inputClass} defaultValue="">
                      <option value="">Choose one</option>
                      {DELIVERY.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="files" className={labelClass}>
                    Files
                  </label>
                  <input
                    id="files"
                    name={FORM_FIELDS.files}
                    type="file"
                    multiple
                    accept={RFQ_FILE_TYPES.join(",")}
                    className="block w-full text-secondary file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-light file:text-primary file:font-medium"
                    {...errProps("files")}
                  />
                  <p className="text-sm text-secondary mt-1">
                    DXF, DWG, STEP/STP, PDF, JPG or PNG. You can pick more than
                    one. Up to {MAX_FILE_MB} MB each.
                  </p>
                  <FieldError id="files-error" msg={errors.files} />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="industry" className={labelClass}>
                      Industry
                    </label>
                    <select id="industry" name="industry" className={inputClass} defaultValue="">
                      <option value="">Choose one</option>
                      {INDUSTRIES.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="heard_about" className={labelClass}>
                      How did you hear about us?
                    </label>
                    <select id="heard_about" name="heard_about" className={inputClass} defaultValue="">
                      <option value="">Choose one</option>
                      {HEARD_ABOUT.map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {state === "error" && (
                  <div
                    className="flex items-start bg-light rounded p-4 text-primary"
                    role="alert"
                  >
                    <AlertCircleIcon className="h-5 w-5 mr-3 mt-0.5 text-red-700 shrink-0" />
                    <p>
                      Sorry, your request didn't go through. Please try again,
                      or email it to{" "}
                      <a href={RFQ_MAILTO} className="text-accent hover:underline">
                        {EMAIL}
                      </a>{" "}
                      with your files attached, or call{" "}
                      <a href={PHONE_HREF} className="text-accent hover:underline">
                        {PHONE_DISPLAY}
                      </a>
                      .
                    </p>
                  </div>
                )}

                {formOn ? (
                  <button
                    type="submit"
                    className="btn-primary w-full md:w-auto disabled:opacity-60"
                    disabled={state === "sending"}
                  >
                    {state === "sending" ? "Sending..." : "Send my quote request"}
                  </button>
                ) : (
                  // FORM_ENDPOINT is empty: online sending is off. Show the
                  // honest note and the email/call fallback instead.
                  <div className="border-t border-light pt-6">
                    <button
                      type="submit"
                      className="btn-primary w-full md:w-auto opacity-50 cursor-not-allowed mb-3"
                      disabled
                      aria-describedby="form-off-note"
                    >
                      Send my quote request
                    </button>
                    <p id="form-off-note" className="text-secondary mb-6">
                      Online sending isn't switched on yet. For now, please
                      email your RFQ with your files attached, or call us.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <a
                        href={RFQ_MAILTO}
                        className="btn-primary flex items-center justify-center"
                      >
                        <MailIcon className="h-5 w-5 mr-2" />
                        Email Your RFQ
                      </a>
                      <a
                        href={PHONE_HREF}
                        className="btn-primary flex items-center justify-center"
                      >
                        <PhoneIcon className="h-5 w-5 mr-2" />
                        Call {PHONE_DISPLAY}
                      </a>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};
