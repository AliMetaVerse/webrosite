import { SectionHeading, Button } from "../ui";
import { ArrowRightIcon, MailIcon, PhoneIcon } from "../icons";
import type { Messages } from "@/lib/messages/en";

// Offices as ground stations. The country code and coordinates are the same in
// every language; names come from the dictionary, in this order.
const stations = [
  { code: "FI", coords: "60.17°N 24.94°E", phone: "+358 9 4250 5300", email: "myynti@webropol.fi" },
  { code: "UK", coords: "51.51°N 0.13°W", phone: "+44 20 3608 0210", email: "sales@webropol.co.uk" },
  { code: "SE", coords: "59.33°N 18.07°E", phone: "+46 8 559 26 700", email: "forsaljning@webropol.se" },
  { code: "DE", coords: "50.11°N 8.68°E", phone: "+49 69 9579 7350", email: "vertrieb@webropol.de" },
];

export function Locations({ t }: { t: Messages }) {
  return (
    <section className="bg-surface py-24 lg:py-36">
      <div className="container-x">
        <SectionHeading
          index="05"
          eyebrow={t.locations.eyebrow}
          title={t.locations.title}
          intro={t.locations.intro}
        />
        <div className="stagger mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stations.map((o, i) => (
            <article
              key={o.code}
              className="reveal panel-card lift flex flex-col p-6"
            >
              <div className="flex items-center justify-between font-mono text-xs text-faint">
                <span className="rounded-md border border-line-strong px-2 py-1 text-sm font-medium text-signal">
                  {o.code}
                </span>
                <span>{o.coords}</span>
              </div>
              <h3 className="mt-8 font-display text-2xl font-semibold text-fg">
                {t.locations.offices[i].country}
              </h3>
              <p className="mt-1 text-sm text-faint">
                {t.locations.offices[i].city}
              </p>
              <div className="mt-6 space-y-2.5 border-t border-line pt-5 text-sm">
                <a
                  href={`tel:${o.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2.5 text-muted transition-colors hover:text-signal"
                >
                  <PhoneIcon className="text-base text-faint" />
                  {o.phone}
                </a>
                <a
                  href={`mailto:${o.email}`}
                  className="flex items-center gap-2.5 break-all text-muted transition-colors hover:text-signal"
                >
                  <MailIcon className="text-base text-faint" />
                  {o.email}
                </a>
              </div>
              <Button
                href="#contact"
                variant="ghost"
                className="mt-auto justify-start px-0 pt-6"
              >
                {t.locations.goToSite}
                <ArrowRightIcon className="text-base" />
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
