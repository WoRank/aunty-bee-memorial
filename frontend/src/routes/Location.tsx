import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import AppBar from "../components/layout/AppBar";
import Icon from "../components/ui/Icon";

const VENUE = {
  name: "PCG Zimmermann Memorial, Nungua",
  address: "Nungua, Accra, Ghana",
  lat: 5.6037,
  lng: -0.0777,
};

export default function Location() {
  return (
    <>
      <AppBar title="Location" subtitle="Venue & directions" />
      <main className="max-w-2xl mx-auto pb-32">
        <section className="px-4 pt-6">
          <div className="rounded-3xl overflow-hidden border border-navy/10 shadow-[0_20px_60px_-24px_rgba(20,33,61,0.35)] h-72">
            <MapContainer
              center={[VENUE.lat, VENUE.lng]}
              zoom={15}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={[VENUE.lat, VENUE.lng]}>
                <Popup>{VENUE.name}</Popup>
              </Marker>
            </MapContainer>
          </div>
        </section>

        <section className="px-4 py-6 space-y-4">
          <div className="ui-card p-5 animate-fade-up">
            <div className="flex items-start gap-3">
              <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-gold to-gold-light text-navy flex items-center justify-center shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]">
                <Icon name="pin" className="w-5 h-5" />
              </span>
              <div>
                <h2 className="font-serif text-xl font-semibold text-navy leading-tight">
                  {VENUE.name}
                </h2>
                <p className="text-sm text-navy/65 mt-1">{VENUE.address}</p>
              </div>
            </div>
          </div>

          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${VENUE.lat},${VENUE.lng}`}
            target="_blank"
            rel="noreferrer"
            className="ui-btn-primary w-full"
          >
            <Icon name="pin" className="w-4 h-4" />
            Open in Google Maps
          </a>
          <a
            href={`https://maps.apple.com/?daddr=${VENUE.lat},${VENUE.lng}`}
            target="_blank"
            rel="noreferrer"
            className="ui-btn-outline w-full"
          >
            Open in Apple Maps
          </a>
        </section>
      </main>
    </>
  );
}
