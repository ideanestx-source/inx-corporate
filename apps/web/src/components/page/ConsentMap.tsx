"use client";

import { useConsent } from "@/components/consent/ConsentProvider";

/**
 * Area map (docs/reference-notes.md section 3.8). Nothing is requested from OpenStreetMap until the visitor
 * has allowed Functional cookies; before that, a card explains what loading it would share. The view covers
 * Chennai and Avadi at area level: exact pins are a placeholder INX can supply (D44).
 */
const SRC =
  "https://www.openstreetmap.org/export/embed.html?bbox=79.98%2C12.98%2C80.34%2C13.2&layer=mapnik";

export function ConsentMap() {
  const { consent, known, save, manage } = useConsent();
  if (known && consent?.functional) {
    return (
      <div className="map">
        <iframe
          title="Map of the Chennai area, showing where the INX offices are"
          src={SRC}
          loading="lazy"
          referrerPolicy="no-referrer"
          sandbox="allow-scripts allow-same-origin"
        />
        <p className="map-note">
          Area map © OpenStreetMap contributors. It shows the Chennai area, not the exact entrances.
        </p>
      </div>
    );
  }
  return (
    <div className="map map--gate">
      <h3 className="map-h">Show the area map</h3>
      <p>
        The map is provided by OpenStreetMap. Loading it shares your IP address with that service and
        needs Functional cookies. Until you allow them, nothing is requested from it.
      </p>
      <div className="map-actions">
        <button
          type="button"
          className="btn btn-primary"
          disabled={!known}
          onClick={() => save({ analytics: consent?.analytics ?? false, functional: true, marketing: consent?.marketing ?? false })}
        >
          Allow functional cookies and show map
        </button>
        <button type="button" className="btn btn-choice" onClick={manage}>
          Manage preferences
        </button>
      </div>
    </div>
  );
}
