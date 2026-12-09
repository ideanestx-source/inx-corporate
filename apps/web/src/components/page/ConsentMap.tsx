"use client";

import { useConsent } from "@/components/consent/ConsentProvider";
import { SITE } from "@/config/site";

/**
 * Office maps (docs/reference-notes.md section 3.8). Nothing is requested from OpenStreetMap until the visitor
 * has allowed Functional cookies; before that, a card explains what loading it would share. One pinned map
 * per office in SITE.offices.
 */
const D = 0.012;
const embed = ({ lat, lon }: { lat: number; lon: number }) =>
  `https://www.openstreetmap.org/export/embed.html?bbox=${lon - D}%2C${lat - D}%2C${lon + D}%2C${lat + D}&layer=mapnik&marker=${lat}%2C${lon}`;

export function ConsentMap() {
  const { consent, known, save, manage } = useConsent();
  if (known && consent?.functional) {
    return (
      <div className="map">
        <div className="map-grid">
          {SITE.offices.map((o) => (
            <iframe
              key={o.label}
              title={"Map showing the INX " + o.label}
              src={embed(o.pin)}
              loading="lazy"
              referrerPolicy="no-referrer"
              sandbox="allow-scripts allow-same-origin"
            />
          ))}
        </div>
        <p className="map-note">Maps © OpenStreetMap contributors.</p>
      </div>
    );
  }
  return (
    <div className="map map--gate">
      <h3 className="map-h">Show the office maps</h3>
      <p>
        The maps are provided by OpenStreetMap. Loading them shares your IP address with that service and
        needs Functional cookies. Until you allow them, nothing is requested from it.
      </p>
      <div className="map-actions">
        <button
          type="button"
          className="btn btn-primary"
          disabled={!known}
          onClick={() => save({ analytics: consent?.analytics ?? false, functional: true, marketing: consent?.marketing ?? false })}
        >
          Allow functional cookies and show maps
        </button>
        <button type="button" className="btn btn-choice" onClick={manage}>
          Manage preferences
        </button>
      </div>
    </div>
  );
}
