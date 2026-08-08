import { useEffect, useRef } from "react";
import L from "leaflet";

export default function ReportLocationMap({ latitude, longitude, label }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;
    if (latitude == null || longitude == null) return;

    const map = L.map(mapRef.current).setView([latitude, longitude], 15);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    markerRef.current = L.marker([latitude, longitude]).addTo(map);
    if (label) {
      markerRef.current.bindPopup(label).openPopup();
    }

    mapInstanceRef.current = map;

    setTimeout(() => {
      map.invalidateSize();
    }, 100);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [latitude, longitude, label]);

  if (latitude == null || longitude == null) {
    return (
      <div className="w-full min-h-[220px] bg-gray-50 rounded-lg flex items-center justify-center text-sm text-gray-400 border border-dashed border-gray-200">
        No location coordinates available for this report.
      </div>
    );
  }

  return <div ref={mapRef} className="w-full h-[300px] rounded-lg" />;
}