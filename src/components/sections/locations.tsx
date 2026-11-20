"use client";

import { SectionHeading, Button, ArrowRightIcon } from "../ui";
import { MailIcon, PhoneIcon, PinIcon } from "../icons";
import { useI18n } from "@/lib/i18n";

const contacts = [
  { flag: "🇫🇮", phone: "+358 9 4250 5300", email: "myynti@webropol.fi" },
  { flag: "🇬🇧", phone: "+44 20 3608 0210", email: "sales@webropol.co.uk" },
  { flag: "🇸🇪", phone: "+46 8 559 26 700", email: "forsaljning@webropol.se" },
  { flag: "🇩🇪", phone: "+49 69 9579 7350", email: "vertrieb@webropol.de" },
];

export function Locations() {
  const { t } = useI18n();
  return (
    <section className="bg-panel py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow={t.locations.eyebrow}
          title={t.locations.title}
          intro={t.locations.intro}
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contacts.map((o, i) => (
            <div
              key={o.email}
              className="group surface-card card-lift flex flex-col p-6"
            >
              <span className="text-3xl" aria-hidden>
                {o.flag}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-fg">
                {t.locations.offices[i].country}
              </h3>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-faint">
                <PinIcon className="text-base text-brand-text" />
                {t.locations.offices[i].city}
              </p>
              <div className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm">
                <a
                  href={`tel:${o.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2 text-muted transition-colors hover:text-brand-text"
                >
                  <PhoneIcon className="text-base text-faint" />
                  {o.phone}
                </a>
                <a
                  href={`mailto:${o.email}`}
                  className="flex items-center gap-2 text-muted transition-colors hover:text-brand-text"
                >
                  <MailIcon className="text-base text-faint" />
                  {o.email}
                </a>
              </div>
              <Button
                href="#contact"
                variant="ghost"
                className="mt-auto -ml-3 px-3 pt-5"
              >
                {t.locations.goToSite}
                <ArrowRightIcon className="text-base" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
