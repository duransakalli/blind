import { ArrowUpRight } from "lucide-react";
import { areas, citySlug } from "./areas";

export const metadata = {
  title: "Blind installation service areas",
  description:
    "Find measuring and installation services for custom blinds in Metro Vancouver and the Fraser Valley. Ask about visits elsewhere in British Columbia.",
};

export default function ServiceAreas() {
  return (
    <div className="wrap blockspace areas">
      <p className="label">British Columbia</p>
      <h1>Service areas</h1>
      <p className="max-w-2xl">
        We measure and install custom blinds across Metro Vancouver and the
        Fraser Valley. Choose your city for local window covering ideas and a
        quote.
      </p>
      <div className="city-list grid md:grid-cols-2 gap-x-12 my-12">
        {areas.map(({ city, topic }) => (
          <a key={city} href={"/service-areas/" + citySlug(city)}>
            <h3>
              {city} <ArrowUpRight size={20} />
            </h3>
            <p>{topic}</p>
          </a>
        ))}
      </div>
      <h2>Elsewhere in BC?</h2>
      <p className="mb-6">
        Tell us your community and project details. We’ll confirm travel and
        scheduling options within 24 hours.
      </p>
      <a className="button" href="/#quote">
        Request a Quote <ArrowUpRight size={18} />
      </a>
    </div>
  );
}
