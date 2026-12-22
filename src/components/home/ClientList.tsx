import { ArrowDownToLine } from "lucide-react";
import { portfolioPdfUrl } from "@/lib/site-data";
import { InView, Kicker, LineReveal } from "@/components/motion/in-view";

// Real client and project names from the MNS Interiors portfolio.
const clientGroups = [
  {
    category: "Villas & independent houses",
    clients: [
      "Raju Garu — Mindhi, Gajuwaka",
      "Srikanth Sastry Garu — Simhachalam",
      "Srinivas Garu — Pendurthi",
      "Santhosh Garu — Ranasthalam",
      "Sekhar Garu — Simhachalam / Padmavathi Nagar",
      "Pradeep & Dileep Garu — Triplex Villa, Madhurawada",
      "Srinivas Garu — Bhimili, Dorathota",
      "Naresh Garu & Srinu Garu — Madhurawada",
    ],
  },
  {
    category: "Apartments & flats",
    clients: [
      "Celest Flat Interiors — Gajuwaka",
      "Satish Garu — MVV City, PM Palem",
      "Satish Garu — Kurmannapalem, Gajuwaka",
      "MK Gold Coast Apartments — Vizag",
      "Sujatha Nagar Site Interiors",
    ],
  },
  {
    category: "Restaurants & cafés",
    clients: [
      "Meet & Eat Restaurant — Beach Road",
      "Mahesh Garu Restaurant — Narsipatnam",
      "Planet9 Restaurant — Rama Talkies",
    ],
  },
  {
    category: "Commercial & corporate",
    clients: [
      "Pfizer Pharma Company — Innovation Hub",
      "Raju Garu Dental Clinic — Sankarmatam",
      "Santhu Madam Stylish Cuts & Spa — AR, Narsipatnam",
    ],
  },
];

/** Who we've worked for — names only, as listed in the studio portfolio. */
export function ClientList() {
  return (
    <section id="clients" className="pad-y scroll-mt-16 bg-white">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Kicker>Our clients</Kicker>
            <LineReveal
              lines={["Homes and businesses", "across North Andhra."]}
              className="mt-5 text-h2"
            />
          </div>
          <InView className="fade-up lg:col-span-4 lg:col-start-9">
            <a
              href={portfolioPdfUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 border-b border-ink pb-1 text-[0.9rem] font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
            >
              <ArrowDownToLine className="h-4 w-4" aria-hidden /> Download our portfolio (PDF)
            </a>
          </InView>
        </div>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {clientGroups.map((g, i) => (
            <InView key={g.category} className="fade-up border-t border-ink pt-5" delay={i * 80}>
              <h3 className="text-[1.5rem] leading-tight">{g.category}</h3>
              <ul className="mt-4 space-y-2.5 text-[0.92rem] leading-snug text-ink/75">
                {g.clients.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </InView>
          ))}
        </div>
      </div>
    </section>
  );
}
