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
      <main className="max-w-2xl mx-auto pb-28">
        <div className="h-72 w-full border-b border-navy/10">
          <MapContainer center={[VENUE.lat, VENUE.lng]} zoom={15} style={{ height: "100%", width: "100%" }}>
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[VENUE.lat, VENUE.lng]}>
              <Popup>{VENUE.name}</Popup>
            </Marker>
          </MapContainer>
        </div>

        <section className="px-5 py-6 space-y-4">
          <div className="card p-5">
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0">
                <Icon name="pin" className="w-5 h-5" />
              </span>
              <div>
                <h2 className="display text-xl">{VENUE.name}</h2>
                <p className="text-sm text-navy/65 mt-1">{VENUE.address}</p>
              </div>
            </div>
          </div>

          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${VENUE.lat},${VENUE.lng}`}
            target="_blank"
            rel="noreferrer"
            className="btn-primary w-full"
          >
            <Icon name="pin" className="w-4 h-4" />
            Open in Google Maps
          </a>
          <a
            href={`https://maps.apple.com/?daddr=${VENUE.lat},${VENUE.lng}`}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost w-full"
          >
            Open in Apple Maps
          </a>
        </section>
      </main>
    </>
  );
}
