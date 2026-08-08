import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet.heat";
import { useHeatmapPoints, useHotspots } from "../../hooks/useCrimeHeatmap";

const NIGERIA_CENTER = [9.082, 8.6753];

export default function CrimeHeatmap() {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const heatLayerRef = useRef(null);

  const { data: points, isLoading: pointsLoading } = useHeatmapPoints();
  const { data: hotspots, isLoading: hotspotsLoading } = useHotspots();

  // Map setup — runs once on mount, cleans up once on unmount.
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current).setView(NIGERIA_CENTER, 6);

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
  }, []);

  // Heat layer — re-runs whenever points data changes.
  useEffect(() => {
    const map = mapInstanceRef.current;

    if (!map || !points?.length) return;

    if (heatLayerRef.current) {
      map.removeLayer(heatLayerRef.current);
    }

    const heatData = points.map((p) => [p.latitude, p.longitude, p.weight]);

    heatLayerRef.current = L.heatLayer(heatData, {
      radius: 40,
      blur: 30,
      maxZoom: 18,
      minOpacity: 0.35,
      gradient: {
        0.15: "#2563EB", // Blue
        0.35: "#10B981", // Green
        0.55: "#FACC15", // Yellow
        0.75: "#F97316", // Orange
        1.0: "#DC2626", // Red
      },
    }).addTo(map);

    if (points.length === 1) {
      map.setView([points[0].latitude, points[0].longitude], 14);
    } else {
      const bounds = L.latLngBounds(points.map((p) => [p.latitude, p.longitude]));
      map.fitBounds(bounds, { padding: [40, 40] });
    }
  }, [points]);

  // Hotspot circles — re-runs whenever hotspots data changes.
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !hotspots || hotspots.length === 0) return;

    const markers = [];
    hotspots.forEach((feature) => {
      const [lng, lat] = feature.geometry.coordinates;
      const { risk_level, report_count, radius_meters } = feature.properties;

      const color =
        risk_level === "high" ? "#DC2626" : risk_level === "medium" ? "#F59E0B" : "#10B981";

      const circle = L.circle([lat, lng], {
        radius: radius_meters || 200,
        color,
        fillColor: color,
        fillOpacity: 0.2,
      }).addTo(map);

      circle.bindPopup(
        `<strong>${risk_level.toUpperCase()} risk</strong><br/>${report_count} reports in this area`
      );

      markers.push(circle);
    });

    return () => {
      markers.forEach((m) => map.removeLayer(m));
    };
  }, [hotspots]);

  return (
    <div className="relative">
      <div ref={mapRef} className="w-full h-[400px] rounded-lg" />

      {(pointsLoading || hotspotsLoading) && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/70">
          Loading...
        </div>
      )}
    </div>
  );
}