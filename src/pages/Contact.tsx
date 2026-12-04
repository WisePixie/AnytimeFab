import { useEffect } from "react";
import { MapPinIcon, PhoneIcon, MailIcon, ClockIcon } from "lucide-react";
import {
  CITY,
  EMAIL,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  RFQ_MAILTO,
} from "../siteContact";
export const Contact = () => {
  useEffect(() => {
    document.title = "Contact & Request a Quote | Anytime Fab";
  }, []);
  return (
    <main className="pt-20">
      <section className="section-padding bg-light">
        <div className="container mx-auto">
          <h1 className="text-4xl font-bold text-primary mb-6">Contact Us</h1>
          <p className="text-lg text-secondary max-w-2xl">
            Got a part, a print or a problem? Call or email us and send your
            files.
          </p>
        </div>
      </section>
      <section className="section-padding">
        <div className="container mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold text-primary mb-2">
              Get in Touch
            </h2>
            <div className="w-20 h-1 bg-accent mb-6"></div>
            <p className="text-secondary mb-8">
              Have a project in mind? Let us help bring it to life.
            </p>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-light p-3 rounded-full mr-4">
                  <MapPinIcon className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-1">
                    Our Location
                  </h3>
                  <p className="text-secondary">{CITY}</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-light p-3 rounded-full mr-4">
                  <PhoneIcon className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-1">Phone</h3>
                  <p className="text-secondary">
                    <a
                      href={PHONE_HREF}
                      className="hover:text-accent transition-colors"
                    >
                      {PHONE_DISPLAY}
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-light p-3 rounded-full mr-4">
                  <MailIcon className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-1">Email</h3>
                  <p className="text-secondary">
                    <a
                      href={EMAIL_HREF}
                      className="hover:text-accent transition-colors"
                    >
                      {EMAIL}
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-light p-3 rounded-full mr-4">
                  <ClockIcon className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-1">
                    Business Hours
                  </h3>
                  <p className="text-secondary">Monday - Friday: 6am - 5pm</p>
                  <p className="text-secondary">Weekend: Closed or Appointments Only</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-sm">
            <h2 className="text-3xl font-bold text-primary mb-2">
              Request a Quote
            </h2>
            <div className="w-20 h-1 bg-accent mb-6"></div>
            <p className="text-secondary mb-4">
              Email us your RFQ or give us a call. To get you a quote, send:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-secondary mb-8">
              <li>Drawings, DXF or STEP files, or photos of the part</li>
              <li>Quantity</li>
              <li>Material</li>
              <li>Needed-by date</li>
            </ul>
            <div className="space-y-4">
              <a
                href={RFQ_MAILTO}
                className="btn-primary w-full flex items-center justify-center"
              >
                <MailIcon className="h-5 w-5 mr-2" />
                Email Your RFQ
              </a>
              <a
                href={PHONE_HREF}
                className="btn-primary w-full flex items-center justify-center"
              >
                <PhoneIcon className="h-5 w-5 mr-2" />
                Call {PHONE_DISPLAY}
              </a>
            </div>
            <p className="text-sm text-secondary mt-6">
              The email button opens your email app with the subject line
              filled in. Attach your files before you send. You can also email{" "}
              <a href={EMAIL_HREF} className="text-accent hover:underline">
                {EMAIL}
              </a>{" "}
              directly.
            </p>
          </div>
        </div>

      </section>
    </main>
  );
};
