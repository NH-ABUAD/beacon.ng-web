import { useEffect, useRef } from "react";
import L from "leaflet";
import { getRiskColor } from "../../utils/riskColor";

export default function ReportLocationMap({ latitude, longitude, label, risk }) {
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

    mapInstanceRef.current = map;

    setTimeout(() => {
      map.invalidateSize();
    }, 100);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [latitude, longitude]);

  // Marker — recreated whenever coordinates or risk change
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || latitude == null || longitude == null) return;

    if (markerRef.current) {
      map.removeLayer(markerRef.current);
    }

    const color = getRiskColor(risk);
    const icon = L.divIcon({
      className: "",
      html: `<div style="
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: ${color};
        border: 3px solid white;
        box-shadow: 0 0 0 1px ${color}, 0 2px 6px rgba(0,0,0,0.3);
      "></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });

    markerRef.current = L.marker([latitude, longitude], { icon }).addTo(map);
    if (label) {
      markerRef.current.bindPopup(label);
    }
  }, [latitude, longitude, risk, label]);

  if (latitude == null || longitude == null) {
    return (
      <div className="w-full min-h-[220px] bg-gray-50 rounded-lg flex items-center justify-center text-sm text-gray-400 border border-dashed border-gray-200">
        No location coordinates available for this report.
      </div>
    );
  }

  return <div ref={mapRef} className="w-full h-[300px] rounded-lg" />;
}