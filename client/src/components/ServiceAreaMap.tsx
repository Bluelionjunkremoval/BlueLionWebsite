/**
 * ServiceAreaMap — Blue Lion Junk Solutions
 * Netlify-compatible: uses Google Maps embed iframe (no API key required).
 * Shows Brevard County, FL centered on Melbourne (HQ).
 */

const CITIES = [
  { name: "Melbourne", primary: true },
  { name: "Palm Bay", primary: false },
  { name: "Titusville", primary: false },
  { name: "Cocoa", primary: false },
  { name: "Rockledge", primary: false },
  { name: "Merritt Island", primary: false },
  { name: "Viera", primary: false },
  { name: "Cape Canaveral", primary: false },
  { name: "Cocoa Beach", primary: false },
  { name: "Satellite Beach", primary: false },
  { name: "Indian Harbour Beach", primary: false },
  { name: "West Melbourne", primary: false },
  { name: "Malabar", primary: false },
  { name: "Grant-Valkaria", primary: false },
];

// Free Google Maps embed — Brevard County, FL (no API key needed)
const EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d220879.24!2d-80.72!3d28.22!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e0a1b1b1b1b1b1%3A0x0!2sBrevard+County%2C+FL!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus";

export default function ServiceAreaMap() {
  return (
    <div className="relative w-full rounded-xl overflow-hidden shadow-lg border border-blue-100">
      {/* Legend overlay */}
      <div className="absolute top-3 left-3 z-10 bg-white/95 backdrop-blur-sm rounded-lg shadow-md px-3 py-2 border border-blue-100">
        <p
          className="text-xs font-semibold text-[#1C2E4A] mb-1.5"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Service Area — Brevard County, FL
        </p>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-3.5 h-3.5 rounded-full bg-[#1C2E4A] border-2 border-[#4A7FC1] flex-shrink-0" />
          <span className="text-xs text-gray-600">Melbourne (HQ)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#4A7FC1] border-2 border-white flex-shrink-0" />
          <span className="text-xs text-gray-600">Cities Served</span>
        </div>
      </div>

      {/* Google Maps iframe embed — free, no API key */}
      <iframe
        title="Blue Lion Junk Solutions Service Area — Brevard County FL"
        src={EMBED_SRC}
        width="100%"
        style={{ border: 0, display: "block" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-[480px] md:h-[560px]"
      />

      {/* Cities served chips at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1C2E4A]/90 to-transparent px-4 py-3 flex flex-wrap gap-1.5 justify-center">
        {CITIES.map((city) => (
          <span
            key={city.name}
            className="text-[10px] font-semibold text-white bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full border border-white/30"
          >
            {city.primary ? `📍 ${city.name}` : city.name}
          </span>
        ))}
      </div>
    </div>
  );
}
