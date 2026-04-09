/**
 * ServiceAreaMap — Blue Lion Junk Solutions
 * Design: "Regal Authority" — Heraldic Elegance
 * 
 * Interactive Google Maps section showing all Brevard County cities served.
 * Custom navy/blue branded pins with info windows on click.
 * Fonts: Proza Libre (headlines), DM Sans (body)
 */

import { useRef, useState } from "react";
import { MapView } from "@/components/Map";

// All Brevard County cities served by Blue Lion Junk Solutions
// Coordinates are accurate lat/lng for each city center
const BREVARD_CITIES = [
  { name: "Melbourne", lat: 28.0836, lng: -80.6081, primary: true },
  { name: "Palm Bay", lat: 27.9945, lng: -80.5887, primary: false },
  { name: "Titusville", lat: 28.6122, lng: -80.8076, primary: false },
  { name: "Cocoa", lat: 28.3861, lng: -80.7420, primary: false },
  { name: "Rockledge", lat: 28.3203, lng: -80.7273, primary: false },
  { name: "Merritt Island", lat: 28.5355, lng: -80.6701, primary: false },
  { name: "Viera", lat: 28.2661, lng: -80.7259, primary: false },
  { name: "Cape Canaveral", lat: 28.3922, lng: -80.6077, primary: false },
  { name: "Cocoa Beach", lat: 28.3200, lng: -80.6076, primary: false },
  { name: "Satellite Beach", lat: 28.1775, lng: -80.5921, primary: false },
  { name: "Indian Harbour Beach", lat: 28.1478, lng: -80.5921, primary: false },
  { name: "West Melbourne", lat: 28.0642, lng: -80.6609, primary: false },
  { name: "Malabar", lat: 27.9981, lng: -80.5698, primary: false },
  { name: "Palm Shores", lat: 28.2167, lng: -80.6667, primary: false },
  { name: "Grant-Valkaria", lat: 27.9270, lng: -80.5698, primary: false },
];

// Brevard County approximate center
const BREVARD_CENTER = { lat: 28.2639, lng: -80.7214 };

interface ActiveCity {
  name: string;
  primary: boolean;
}

export default function ServiceAreaMap() {
  const markersRef = useRef<google.maps.marker.AdvancedMarkerElement[]>([]);
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);
  const [activeCity, setActiveCity] = useState<ActiveCity | null>(null);

  const handleMapReady = (map: google.maps.Map) => {
    // Style the map with a clean, light style that matches the brand
    map.setOptions({
      styles: [
        { elementType: "geometry", stylers: [{ color: "#f5f5f0" }] },
        { elementType: "labels.text.fill", stylers: [{ color: "#1C2E4A" }] },
        { elementType: "labels.text.stroke", stylers: [{ color: "#ffffff" }] },
        {
          featureType: "administrative",
          elementType: "geometry.stroke",
          stylers: [{ color: "#c9c9c9" }],
        },
        {
          featureType: "administrative.land_parcel",
          elementType: "labels.text.fill",
          stylers: [{ color: "#6b7280" }],
        },
        {
          featureType: "landscape.natural",
          elementType: "geometry",
          stylers: [{ color: "#dde8d0" }],
        },
        {
          featureType: "poi",
          elementType: "geometry",
          stylers: [{ color: "#e8f0e8" }],
        },
        {
          featureType: "poi",
          elementType: "labels.text.fill",
          stylers: [{ color: "#4A7FC1" }],
        },
        {
          featureType: "poi.park",
          elementType: "geometry",
          stylers: [{ color: "#c8dfc8" }],
        },
        {
          featureType: "road",
          elementType: "geometry",
          stylers: [{ color: "#ffffff" }],
        },
        {
          featureType: "road.arterial",
          elementType: "labels.text.fill",
          stylers: [{ color: "#4b5563" }],
        },
        {
          featureType: "road.highway",
          elementType: "geometry",
          stylers: [{ color: "#dadada" }],
        },
        {
          featureType: "road.highway",
          elementType: "labels.text.fill",
          stylers: [{ color: "#1C2E4A" }],
        },
        {
          featureType: "transit.line",
          elementType: "geometry",
          stylers: [{ color: "#e5e7eb" }],
        },
        {
          featureType: "water",
          elementType: "geometry",
          stylers: [{ color: "#a8c8e8" }],
        },
        {
          featureType: "water",
          elementType: "labels.text.fill",
          stylers: [{ color: "#1C2E4A" }],
        },
      ],
    });

    // Create a shared InfoWindow
    infoWindowRef.current = new google.maps.InfoWindow();

    // Create custom marker pins for each city
    BREVARD_CITIES.forEach((city) => {
      // Build custom pin HTML element
      const pinEl = document.createElement("div");
      pinEl.style.cssText = `
        display: flex;
        flex-direction: column;
        align-items: center;
        cursor: pointer;
        transition: transform 0.2s ease;
      `;

      const dot = document.createElement("div");
      dot.style.cssText = `
        width: ${city.primary ? "20px" : "14px"};
        height: ${city.primary ? "20px" : "14px"};
        background: ${city.primary ? "#1C2E4A" : "#4A7FC1"};
        border: ${city.primary ? "3px" : "2px"} solid ${city.primary ? "#4A7FC1" : "#ffffff"};
        border-radius: 50%;
        box-shadow: 0 2px 8px rgba(28,46,74,0.4);
        transition: transform 0.2s ease, box-shadow 0.2s ease;
      `;

      const label = document.createElement("div");
      label.style.cssText = `
        margin-top: 4px;
        background: ${city.primary ? "#1C2E4A" : "rgba(28,46,74,0.85)"};
        color: white;
        font-family: 'DM Sans', sans-serif;
        font-size: ${city.primary ? "11px" : "10px"};
        font-weight: ${city.primary ? "600" : "500"};
        padding: 2px 6px;
        border-radius: 4px;
        white-space: nowrap;
        box-shadow: 0 1px 4px rgba(0,0,0,0.25);
        pointer-events: none;
      `;
      label.textContent = city.primary ? `📍 ${city.name} (HQ)` : city.name;

      pinEl.appendChild(dot);
      pinEl.appendChild(label);

      // Hover effects
      pinEl.addEventListener("mouseenter", () => {
        dot.style.transform = "scale(1.3)";
        dot.style.boxShadow = "0 4px 14px rgba(74,127,193,0.6)";
        label.style.background = "#4A7FC1";
      });
      pinEl.addEventListener("mouseleave", () => {
        dot.style.transform = "scale(1)";
        dot.style.boxShadow = "0 2px 8px rgba(28,46,74,0.4)";
        label.style.background = city.primary ? "#1C2E4A" : "rgba(28,46,74,0.85)";
      });

      const marker = new google.maps.marker.AdvancedMarkerElement({
        map,
        position: { lat: city.lat, lng: city.lng },
        title: city.name,
        content: pinEl,
      });

      // Click to show info window
      marker.addListener("click", () => {
        if (infoWindowRef.current) {
          infoWindowRef.current.setContent(`
            <div style="font-family:'DM Sans',sans-serif; padding:8px 4px; min-width:180px;">
              <div style="font-family:'Proza Libre',serif; font-size:16px; font-weight:700; color:#1C2E4A; margin-bottom:4px;">
                ${city.primary ? "📍 " : ""}${city.name}
                ${city.primary ? '<span style="font-size:11px;background:#4A7FC1;color:white;padding:1px 6px;border-radius:4px;margin-left:4px;">HQ</span>' : ""}
              </div>
              <div style="font-size:13px; color:#374151; margin-bottom:8px;">
                Brevard County, FL
              </div>
              <div style="font-size:12px; color:#4b5563; margin-bottom:10px;">
                ✅ Junk removal &amp; demolition services available
              </div>
              <a href="tel:3217708085" style="display:inline-block;background:#1C2E4A;color:white;font-size:13px;font-weight:600;padding:6px 14px;border-radius:6px;text-decoration:none;">
                📞 Call (321) 770-8085
              </a>
            </div>
          `);
          infoWindowRef.current.open({ map, anchor: marker });
          setActiveCity({ name: city.name, primary: city.primary });
        }
      });

      markersRef.current.push(marker);
    });
  };

  return (
    <div className="relative w-full rounded-xl overflow-hidden shadow-lg border border-blue-100">
      {/* Map legend overlay */}
      <div className="absolute top-3 left-3 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-md px-3 py-2 border border-blue-100">
        <p className="text-xs font-semibold text-[#1C2E4A] mb-1.5" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          Service Area
        </p>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-3.5 h-3.5 rounded-full bg-[#1C2E4A] border-2 border-[#4A7FC1] flex-shrink-0" />
          <span className="text-xs text-gray-600">Melbourne (Base)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#4A7FC1] border-2 border-white flex-shrink-0" />
          <span className="text-xs text-gray-600">Cities Served</span>
        </div>
      </div>

      {/* Active city indicator */}
      {activeCity && (
        <div className="absolute top-3 right-3 z-10 bg-[#1C2E4A]/90 backdrop-blur-sm text-white rounded-lg shadow-md px-3 py-2 text-xs font-medium"
          style={{ fontFamily: "'DM Sans', sans-serif" }}>
          📍 {activeCity.name}
        </div>
      )}

      <MapView
        className="w-full h-[480px] md:h-[560px]"
        initialCenter={BREVARD_CENTER}
        initialZoom={10}
        onMapReady={handleMapReady}
      />
    </div>
  );
}
