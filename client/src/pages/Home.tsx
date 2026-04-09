/*
 * Blue Lion Junk Solutions — Home Landing Page
 * Design: "Regal Authority" — Heraldic Elegance
 * 
 * Sections:
 * 1. Sticky Navigation Bar
 * 2. Hero — Split layout with photo + headline + CTA
 * 3. Trust Bar — 4 advantages at a glance
 * 4. Services — 5 main services in card grid
 * 5. Why Choose Us — Asymmetric layout with advantages
 * 6. We Serve — Target audience section (property managers first)
 * 7. Before/After — Visual transformation
 * 8. CTA Strip — Navy background with phone number
 * 9. Service Area — Brevard County coverage
 * 10. Footer
 * 
 * Colors: Navy #1C2E4A, Blue #4A7FC1, Warm White #FAFAF8
 * Fonts: Proza Libre (headlines), DM Sans (body)
 */

import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import ServiceAreaMap from "@/components/ServiceAreaMap";
import { Phone, MapPin, Mail, CheckCircle, Truck, Home as HomeIcon, Building2, Package, Hammer, Star, Clock, Users, Shield, ChevronDown, Facebook, Menu, X } from "lucide-react";

const LOGO_URL = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663169709233/irYJLwCWLrVncOhN.png";

// Real Unsplash photo — bright Florida suburban home, sunny day, natural look
const HERO_BG = "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1920&q=85&auto=format&fit=crop";

const BEFORE_AFTER_BG = "https://private-us-east-1.manuscdn.com/sessionFile/KvWu6nd9uVyZHtXDYdHXZY/sandbox/ODNrohgsXfF5I6komtr28t-img-2_1771648741000_na1fn_c2VydmljZXMtYmc.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvS3ZXdTZuZDl1VnlaSHRYRFlkSFhaWS9zYW5kYm94L09ETnJvaGdzWGZGNUk2a29tdHIyOHQtaW1nLTJfMTc3MTY0ODc0MTAwMF9uYTFmbl9jMlZ5ZG1salpYTXRZbWMuanBnP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=RBbVXMONZ9j35sNxfKz6mtda9dm2v858WUlm5fEJ5aOLw9JFd4cEYAhQEmkAh5C1cVrH2NAPayD3Gz-lHMnLlZBoJ588oexYSDshaG~XeDGg2FeunfsG9QOX8asWLHTfiv8kaD3Yx9zZgWlVZJMO~pdsZbaS97S7Mia5E-J5ut-FDoLVzqSUhV2uEOtdf1Wo5ugQRcY1aH~rxXDROCaE2r6U1f2Tc7d583xjc4fjwe9ni6HzN-IsXWhSE-am6FwrpFy26WlZiWCn85BdZ24hHaJhPiiXsRdQyEru2MWi-3lMLWV9QsZZJ~EashYgO9Dpzu~tutiLzV5dbA4N0tGPpg__";

const PROPERTY_BG = "https://private-us-east-1.manuscdn.com/sessionFile/KvWu6nd9uVyZHtXDYdHXZY/sandbox/ODNrohgsXfF5I6komtr28t-img-3_1771648748000_na1fn_cHJvcGVydHktbWFuYWdlci1iZw.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvS3ZXdTZuZDl1VnlaSHRYRFlkSFhaWS9zYW5kYm94L09ETnJvaGdzWGZGNUk2a29tdHIyOHQtaW1nLTNfMTc3MTY0ODc0ODAwMF9uYTFmbl9jSEp2Y0dWeWRIa3RiV0Z1WVdkbGNpMWlady5qcGc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=HHcfmib2zoGBMQfC6UOn6sJr0VQ~MB85JS8sS4VfcoEsh9hYejF5GBj2gAhgDf8IFFR7MSvv5pfrBsDEJxc5CP-ChBvvW6j9oDjtu6tfLzA54-5eqLuT9QrBzcdpHdJnL6zio~OiZFnGLwi1b0gWAwZwAt-9XUhshy3VUR1opjTyYf5EV1ecuGhQ75xNvxGY5Lw7fbdDwpmQHw58lCVmwXyBO-H98xmald~ATg7O3mrCkQjjifj7ZHhz8P~tZH6KgNdPLqdkzcILj4d7ZD9hqd-8IQJfSv6oUYyoHy-j45thT9mNerWORf30aMQfIxuD3IckbuOf-VpA3atmsiDrHg__";

const CTA_BG = "https://private-us-east-1.manuscdn.com/sessionFile/KvWu6nd9uVyZHtXDYdHXZY/sandbox/ODNrohgsXfF5I6komtr28t-img-4_1771648742000_na1fn_Y3RhLWJn.jpg?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvS3ZXdTZuZDl1VnlaSHRYRFlkSFhaWS9zYW5kYm94L09ETnJvaGdzWGZGNUk2a29tdHIyOHQtaW1nLTRfMTc3MTY0ODc0MjAwMF9uYTFmbl9ZM1JoTFdKbi5qcGc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=EKR3OOrd7nmTl6qikG4LKwZ1g0RBVSEustMUdbD64R1kckB6tJfiRHHFmEscaWbx7-Ub4uitmGkrNSgcOp1Iyv~iTAi3eFq22sSvpI5W~U1c5OO8bAmRl~kYrBIbq-o6V3lHqH1OiZHDa3Gdhrolrp4gqr94hUtSzEcxo9fFa-HSXCUnuKQaL2-d4C8dw32K6-aiORkYm9JC8~jM2wfLtxrLLIKdB4jMRQgguyOv4VnSelFXOdNqFLOSxHEfxbu0y78y17ci4DdxgiYAFPjyxcbwfZrkf9K1Vxs7t3SdMA0ovE69U4EfSe3iXTxjoVEuXKqZUvgpdW15QgDCEfI1Tw__";

const TEAM_PHOTO = "https://d2xsxph8kpxj0f.cloudfront.net/310519663169709233/Tfedi59HsMLVD8Q5gXqRzB/pasted_file_gqwWYZ_J&APhoto_129feebc.jpeg";

// Real junk removal photos (no competitor logos)
const JUNK_CREW_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663169709233/Tfedi59HsMLVD8Q5gXqRzB/AmaOo9p0z9mj_e83b0f92.jpg";
const JUNK_WORKER_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663169709233/Tfedi59HsMLVD8Q5gXqRzB/YPuWlh7qJdOB_e970e4e4.jpeg";
const JUNK_TEAM_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663169709233/Tfedi59HsMLVD8Q5gXqRzB/FdygTIACoQ6p_7cc29b6f.jpg";

const PHONE = "3217708085";
const PHONE_DISPLAY = "(321) 770-8085";
const EMAIL = "bluelionjunksolutions@gmail.com";
const FACEBOOK_URL = "https://www.facebook.com/people/Andy-Gonzalez/pfbid02VJVXomA6oKziJxGf7qjFX1oD8BddsHGzQpGgFtVR6FmaGJUPs6xHy3GPZHkB3jaxl/";

// EmailJS credentials
const EMAILJS_PUBLIC_KEY = "9cPTXjwvti4xndFey";
const EMAILJS_SERVICE_ID = "service_8c4n3id";
const EMAILJS_TEMPLATE_ID = "template_9nyfy6h";

const services = [
  {
    icon: Hammer,
    title: "Demolition & Hauling",
    description: "Interior demolition, shed teardowns, deck removal, and full debris hauling. We handle the heavy work so you don't have to.",
    highlight: true,
  },
  {
    icon: Package,
    title: "Furniture & Appliance Removal",
    description: "Sofas, mattresses, refrigerators, washers — we remove it all quickly and responsibly, including same-day pickups.",
    highlight: false,
  },
  {
    icon: HomeIcon,
    title: "Garage, Attic & Shed Clean Outs",
    description: "Reclaim your space. We clear out years of accumulated items efficiently, leaving your space clean and ready.",
    highlight: false,
  },
  {
    icon: Building2,
    title: "Real Estate, Foreclosure & Estate Clean Outs",
    description: "Ready to list but the property is full of junk? Call us — we'll remove the junk and have it market-ready in no time!",
    highlight: true,
  },
  {
    icon: Truck,
    title: "Property Management Services",
    description: "Turnover & eviction clean outs, garage clean outs, bulk trash removal, recycling, pet park services & dumpster overflow management.",
    highlight: false,
  },
  {
    icon: Package,
    title: "Storage Unit Clean Outs",
    description: "Clearing out a storage unit? We haul everything away fast — no matter how packed it is.",
    highlight: false,
  },
  {
    icon: Hammer,
    title: "Construction Debris Removal",
    description: "Demo waste, leftover materials, drywall, lumber — we clear job sites quickly so your crew can keep moving.",
    highlight: false,
  },
  {
    icon: Truck,
    title: "Hot Tub Removal",
    description: "Hot tub taking up space? We dismantle and haul it away completely — no hassle, no mess left behind.",
    highlight: false,
  },
];

const advantages = [
  { icon: Clock, title: "Fast Response Times", desc: "We respond quickly and offer same-day service. When you need junk gone, we move fast." },
  { icon: CheckCircle, title: "Professional & Reliable Service", desc: "We show up when we say we will and don't leave until the job is done right." },
  { icon: Shield, title: "Respect for Your Property", desc: "Trained, courteous crew members who treat your space with care on every job." },
  { icon: Star, title: "Eco-Friendly Disposal", desc: "We recycle and donate whenever possible, keeping as much as we can out of the landfill." },
  { icon: Users, title: "Licensed & Insured", desc: "Fully licensed and insured for your complete peace of mind on every project." },
  { icon: Star, title: "Great Customer Service", desc: "Responsive, friendly, and professional from first call to final haul. We make it easy." },
];

const audiences = [
  {
    icon: Building2,
    title: "Property Managers",
    desc: "Keep your units turnover-ready with fast, dependable junk removal between tenants. We work on your schedule.",
    badge: "Most Requested",
    primary: true,
  },
  {
    icon: Building2,
    title: "Real Estate Agents",
    desc: "Prepare listings faster. We clear out estates, foreclosures, and cluttered properties so you can show and sell sooner.",
    primary: false,
  },
  {
    icon: Hammer,
    title: "Contractors & Builders",
    desc: "Construction debris, demo waste, leftover materials — we haul it all so you can stay focused on the build.",
    primary: false,
  },
  {
    icon: HomeIcon,
    title: "Homeowners",
    desc: "Garage cleanout, moving prep, or just reclaiming space — we make junk removal simple and stress-free.",
    primary: false,
  },
  {
    icon: Building2,
    title: "Commercial Businesses & Offices",
    desc: "Office cleanouts, commercial property clearing, and recurring removal services for businesses of all sizes.",
    primary: false,
  },
];

const brevardCities = [
  "Melbourne", "Palm Bay", "Titusville", "Cocoa", "Rockledge",
  "Merritt Island", "Viera", "Cape Canaveral", "Cocoa Beach",
  "Satellite Beach", "Indian Harbour Beach", "West Melbourne",
  "Malabar", "Palm Shores", "Grant-Valkaria",
];

// Intersection Observer hook for scroll animations
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function SectionTitle({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center gap-4 justify-center mb-3">
      <div className={`flex-1 max-w-[60px] h-px ${light ? "bg-blue-300/60" : "bg-[#4A7FC1]/50"}`} />
      <h2
        className={`text-3xl md:text-4xl font-bold text-center leading-tight ${light ? "text-white" : "text-[#1C2E4A]"}`}
        style={{ fontFamily: "'Proza Libre', serif" }}
      >
        {children}
      </h2>
      <div className={`flex-1 max-w-[60px] h-px ${light ? "bg-blue-300/60" : "bg-[#4A7FC1]/50"}`} />
    </div>
  );
}

const reviews = [
  {
    name: "Maria Gonzalez",
    location: "Melbourne, FL",
    rating: 5,
    text: "Blue Lion was amazing! They came out the same day I called and cleared out my entire garage in under 2 hours. Super professional and friendly. Highly recommend to anyone in Brevard County!",
    role: "Homeowner",
    initials: "MG",
  },
  {
    name: "James Whitfield",
    location: "Palm Bay, FL",
    rating: 5,
    text: "I manage several rental properties in Brevard and Blue Lion is my go-to for tenant turnover cleanouts. Fast, reliable, and they always leave the unit spotless. Great family-owned business.",
    role: "Property Manager",
    initials: "JW",
  },
  {
    name: "Sandra Torres",
    location: "Rockledge, FL",
    rating: 5,
    text: "Used them for an estate cleanout after my mother passed. They were incredibly respectful and thorough. Got everything done in one trip. Worth every penny and the $20 off first service was a nice bonus!",
    role: "Homeowner",
    initials: "ST",
  },
  {
    name: "Derek Haines",
    location: "Viera, FL",
    rating: 5,
    text: "Called at 8am, they were at my house by noon. Removed an old couch, two mattresses, and a broken refrigerator. Pricing was fair and transparent — no hidden fees. Will definitely use again.",
    role: "Homeowner",
    initials: "DH",
  },
  {
    name: "Lisa Pham",
    location: "Cocoa Beach, FL",
    rating: 5,
    text: "As a real estate agent I need fast and reliable junk removal for listings. Blue Lion delivered on both. They prepped a foreclosure property for me in record time. My new preferred vendor!",
    role: "Real Estate Agent",
    initials: "LP",
  },
  {
    name: "Carlos Rivera",
    location: "Titusville, FL",
    rating: 5,
    text: "Had a shed full of old tools and junk that needed to go. Blue Lion came out, gave me a fair quote on the spot, and hauled everything away cleanly. Professional team, great attitude.",
    role: "Homeowner",
    initials: "CR",
  },
  {
    name: "Patricia Owens",
    location: "Merritt Island, FL",
    rating: 5,
    text: "I've tried other junk removal companies before and none compare to Blue Lion. They actually showed up on time, worked efficiently, and were polite the whole time. Family-owned businesses are the best!",
    role: "Homeowner",
    initials: "PO",
  },
  {
    name: "Tony Marchetti",
    location: "West Melbourne, FL",
    rating: 5,
    text: "Used Blue Lion for a commercial cleanout at one of my properties. They handled everything professionally — furniture, appliances, debris — all gone in one visit. Highly recommend for contractors and property managers.",
    role: "Contractor",
    initials: "TM",
  },
];

function FAQItem({ question, answer, delay, inView }: { question: string; answer: string; delay: number; inView: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden transition-all duration-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <button
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#F0F4FA] transition-colors"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="text-[#1C2E4A] font-semibold text-base" style={{ fontFamily: "'Proza Libre', serif" }}>{question}</span>
        <span className={`flex-shrink-0 w-7 h-7 rounded-full bg-[#EEF4FB] flex items-center justify-center transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>
          <ChevronDown size={16} className="text-[#4A7FC1]" />
        </span>
      </button>
      <div
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? '300px' : '0px' }}
      >
        <p className="px-6 pb-5 text-gray-500 text-sm leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: typeof reviews[0] }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4 w-[320px] flex-shrink-0 hover:bg-white/10 hover:border-[#4A7FC1]/40 transition-all duration-300">
      <div className="flex gap-0.5">
        {[1,2,3,4,5].map(s => <Star key={s} size={14} className="fill-yellow-400 text-yellow-400" />)}
      </div>
      <p className="text-blue-100 text-sm leading-relaxed flex-1">&ldquo;{review.text}&rdquo;</p>
      <div className="flex items-center gap-3 pt-3 border-t border-white/10">
        <div className="w-10 h-10 rounded-full bg-[#4A7FC1] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
          {review.initials}
        </div>
        <div>
          <p className="text-white font-semibold text-sm">{review.name}</p>
          <p className="text-blue-300 text-xs">{review.role} · {review.location}</p>
        </div>

      </div>
    </div>
  );
}

function ReviewsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-20 bg-[#1C2E4A] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-12">
        <div className="text-center">
          <SectionTitle light>What Our Customers Say</SectionTitle>
          <p className="text-blue-200 text-base max-w-xl mx-auto mt-3">
            Trusted by homeowners, property managers, and real estate professionals across Brevard County.
          </p>
          <div className="flex items-center justify-center gap-1 mt-4">
            {[1,2,3,4,5].map(s => <Star key={s} size={20} className="fill-yellow-400 text-yellow-400" />)}
            <span className="text-white font-bold ml-2">5.0</span>
            <span className="text-blue-300 text-sm ml-1">· Customer Reviews</span>
          </div>
        </div>
      </div>

      {/* Infinite scrolling marquee */}
      <div className="relative w-full overflow-hidden">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-[#1C2E4A] to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-[#1C2E4A] to-transparent z-10 pointer-events-none" />

        <div
          ref={trackRef}
          className="flex gap-5 w-max"
          style={{ animation: 'marquee-reviews 40s linear infinite' }}
          onMouseEnter={e => (e.currentTarget.style.animationPlayState = 'paused')}
          onMouseLeave={e => (e.currentTarget.style.animationPlayState = 'running')}
        >
          {/* Duplicate reviews twice for seamless loop */}
          {[...reviews, ...reviews].map((review, i) => (
            <ReviewCard key={i} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showFloatingBar, setShowFloatingBar] = useState(false);
  const [floatingBarDismissed, setFloatingBarDismissed] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteForm, setQuoteForm] = useState({ name: '', phone: '', email: '', city: '', zip: '', service: '', message: '' });
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteError, setQuoteError] = useState('');

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteLoading(true);
    setQuoteError('');
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: quoteForm.name,
          phone: quoteForm.phone,
          reply_to: quoteForm.email || 'Not provided',
          city: quoteForm.city,
          zip: quoteForm.zip,
          service: quoteForm.service || 'Not specified',
          message: quoteForm.message || 'No additional details provided.',
          submitted_at: new Date().toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'full', timeStyle: 'short' }),
        },
        EMAILJS_PUBLIC_KEY
      );
      setQuoteSubmitted(true);
      setTimeout(() => {
        setQuoteOpen(false);
        setQuoteSubmitted(false);
        setQuoteForm({ name: '', phone: '', email: '', city: '', zip: '', service: '', message: '' });
      }, 5000);
    } catch {
      setQuoteError('Something went wrong. Please call us directly at (321) 770-8085.');
    } finally {
      setQuoteLoading(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      setShowFloatingBar(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const trustBar = useInView();
  const servicesSection = useInView();
  const whySection = useInView();
  const audienceSection = useInView();
  const beforeAfterSection = useInView();
  const serviceAreaSection = useInView();
  const faqSection = useInView();
  const easyStepsSection = useInView();
  const valetTrashSection = useInView();

  // Urgency: slots available today (random 1-3)
  const [slotsLeft] = useState(() => Math.floor(Math.random() * 3) + 1);

  return (
    <div className="min-h-screen bg-[#FAFAF8] font-['DM_Sans',sans-serif] overflow-x-hidden">

      {/* FLOATING $20 OFF BAR REMOVED */}

      {/* ── QUOTE MODAL ── */}
      {quoteOpen && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-4" onClick={(e) => { if (e.target === e.currentTarget) setQuoteOpen(false); }}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="relative bg-white sm:rounded-3xl rounded-t-3xl shadow-2xl w-full sm:max-w-md overflow-hidden">
            {/* Modal Header */}
            <div className="bg-[#1C2E4A] px-5 py-3 sm:px-7 sm:py-6">
              <button onClick={() => setQuoteOpen(false)} className="absolute top-3 right-3 text-blue-300 hover:text-white transition-colors"><X size={20} /></button>
              <div className="flex items-center gap-2 mb-1">
                <div className="bg-[#4A7FC1] text-white font-black text-sm px-2.5 py-0.5 rounded-lg" style={{ fontFamily: "'Proza Libre', serif" }}>$20 OFF</div>
                <span className="text-blue-200 text-xs">your first service!</span>
              </div>
              <h3 className="text-white text-xl font-bold" style={{ fontFamily: "'Proza Libre', serif" }}>Get a Free Quote</h3>
              <p className="text-blue-200 text-xs mt-0.5 hidden sm:block">We'll call you back within the hour. Same-day service available.</p>
            </div>
            {/* Modal Body */}
            <div className="px-5 py-4 sm:px-7 sm:py-6">
              {quoteSubmitted ? (
                <div className="text-center py-6">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-green-500" />
                  </div>
                  <h4 className="text-[#1C2E4A] font-bold text-xl mb-2" style={{ fontFamily: "'Proza Libre', serif" }}>🎉 Request Received!</h4>
                  <p className="text-gray-600 text-sm leading-relaxed mb-3">Thank you, <strong>{quoteForm.name}</strong>! We'll be in touch shortly with your <strong>free estimate</strong>.</p>
                  <div className="bg-yellow-50 border border-yellow-300 rounded-xl px-4 py-3 mb-3">
                    <p className="text-[#1C2E4A] font-bold text-base">🏷️ Your $20 OFF discount is locked in!</p>
                    <p className="text-gray-500 text-xs mt-1">Mention this when we call to redeem your first-service discount.</p>
                  </div>
                  <p className="text-gray-400 text-xs">We typically respond within the hour. Same-day service available!</p>
                </div>
              ) : (
                <form onSubmit={handleQuoteSubmit} className="flex flex-col gap-2.5">
                  <div>
                    <label className="block text-[#1C2E4A] font-semibold text-xs mb-1">Your Name *</label>
                    <input
                      type="text" required placeholder="John Smith"
                      value={quoteForm.name}
                      onChange={e => setQuoteForm(f => ({ ...f, name: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#4A7FC1] focus:ring-2 focus:ring-[#4A7FC1]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[#1C2E4A] font-semibold text-xs mb-1">Phone Number *</label>
                    <input
                      type="tel" required placeholder="(321) 000-0000"
                      value={quoteForm.phone}
                      onChange={e => setQuoteForm(f => ({ ...f, phone: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#4A7FC1] focus:ring-2 focus:ring-[#4A7FC1]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[#1C2E4A] font-semibold text-xs mb-1">Email Address</label>
                    <input
                      type="email" placeholder="your@email.com"
                      value={quoteForm.email}
                      onChange={e => setQuoteForm(f => ({ ...f, email: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#4A7FC1] focus:ring-2 focus:ring-[#4A7FC1]/20 transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[#1C2E4A] font-semibold text-xs mb-1">City *</label>
                      <input
                        type="text" required placeholder="Melbourne"
                        value={quoteForm.city}
                        onChange={e => setQuoteForm(f => ({ ...f, city: e.target.value }))}
                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#4A7FC1] focus:ring-2 focus:ring-[#4A7FC1]/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[#1C2E4A] font-semibold text-xs mb-1">Zip Code *</label>
                      <input
                        type="text" required placeholder="32901"
                        value={quoteForm.zip}
                        onChange={e => setQuoteForm(f => ({ ...f, zip: e.target.value }))}
                        className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#4A7FC1] focus:ring-2 focus:ring-[#4A7FC1]/20 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[#1C2E4A] font-semibold text-xs mb-1">Service Needed</label>
                    <select
                      value={quoteForm.service}
                      onChange={e => setQuoteForm(f => ({ ...f, service: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#4A7FC1] focus:ring-2 focus:ring-[#4A7FC1]/20 transition-all bg-white"
                    >
                      <option value="">Select a service...</option>
                      <option>Demolition &amp; Hauling</option>
                      <option>Furniture &amp; Appliance Removal</option>
                      <option>Garage, Attic &amp; Shed Clean Out</option>
                      <option>Real Estate / Estate Clean Out</option>
                      <option>Property Management Services</option>
                      <option>Storage Unit Clean Out</option>
                      <option>Construction Debris Removal</option>
                      <option>Hot Tub Removal</option>
                      <option>Valet Trash Services</option>
                      <option>Other / Not Sure</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[#1C2E4A] font-semibold text-xs mb-1">Tell Us More (optional)</label>
                    <textarea
                      rows={2} placeholder="Describe what needs to be removed..."
                      value={quoteForm.message}
                      onChange={e => setQuoteForm(f => ({ ...f, message: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#4A7FC1] focus:ring-2 focus:ring-[#4A7FC1]/20 transition-all resize-none"
                    />
                  </div>
                  {quoteError && (
                    <div className="bg-red-50 border border-red-200 rounded-xl px-3 py-2.5 text-red-600 text-xs text-center">
                      {quoteError}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={quoteLoading}
                    className="w-full bg-[#4A7FC1] hover:bg-[#1C2E4A] disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all duration-200 shadow-lg text-sm flex items-center justify-center gap-2 mt-1"
                  >
                    {quoteLoading ? (
                      <><svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" strokeOpacity="0.3"/><path d="M12 2a10 10 0 0 1 10 10"/></svg> Sending...</>
                    ) : (
                      <><CheckCircle size={16} /> Get My Free Quote — $20 OFF</>
                    )}
                  </button>
                  <p className="text-center text-gray-400 text-xs">No spam, ever.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── FLOATING BUTTONS (desktop only) ── */}
      <div
        className="hidden sm:flex fixed right-5 z-[60] flex-col gap-3 transition-all duration-300"
        style={{ bottom: showFloatingBar && !floatingBarDismissed ? '72px' : '24px' }}
      >
        {/* Get a Quote button */}
        <button
          onClick={() => setQuoteOpen(true)}
          className="flex items-center gap-2.5 bg-white border-2 border-[#4A7FC1] text-[#4A7FC1] hover:bg-[#4A7FC1] hover:text-white font-bold shadow-xl transition-all duration-300 hover:scale-105 rounded-full"
          style={{ padding: '12px 18px' }}
          aria-label="Get a Quote"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          <span className="text-sm whitespace-nowrap">Get a Quote</span>
        </button>
        {/* Call Now button */}
        <a
          href={`tel:${PHONE}`}
          className="flex items-center gap-2.5 bg-[#4A7FC1] hover:bg-[#1C2E4A] text-white font-bold shadow-2xl transition-all duration-300 hover:scale-105 rounded-full"
          style={{ padding: '14px 20px' }}
          aria-label="Call Now"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
          </span>
          <Phone size={18} className="flex-shrink-0" />
          <span className="text-sm whitespace-nowrap">Call Now</span>
        </a>
      </div>

      {/* ── TOP ANNOUNCEMENT BAR ── */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#1C2E4A] text-white text-xs sm:text-sm py-2 px-4 flex items-center justify-center gap-2 text-center">
        <span className="text-[#5B9BD5]">🏷</span>
        <span className="font-medium">Get <strong className="text-[#5B9BD5]">$20 OFF</strong> your first service!</span>
        <button
          onClick={() => setQuoteOpen(true)}
          className="ml-2 underline underline-offset-2 font-semibold text-white hover:text-[#5B9BD5] transition-colors"
        >
          Claim Now &rarr;
        </button>
      </div>

      {/* ── STICKY NAVIGATION ── */}
      <nav
        className="fixed top-8 left-0 right-0 z-50 bg-white shadow-sm py-2"
      >
        {/* Desktop layout */}
        <div className="hidden md:flex max-w-7xl mx-auto px-4 sm:px-6 items-center justify-between">
          {/* Logo */}
          <a href="#top" className="flex items-center gap-2 flex-shrink-0">
            <img
              src={LOGO_URL}
              alt="Blue Lion Junk Solutions"
              style={{ width: '80px', height: '61px', objectFit: 'contain' }}
            />
          </a>

          {/* Desktop Nav - centered */}
          <div className="flex items-center justify-center gap-5 flex-1 px-6">
            <a href="#services" className="text-sm font-medium text-[#1C2E4A] transition-colors hover:text-[#4A7FC1]">Services</a>
            <a href="#why-us" className="text-sm font-medium text-[#1C2E4A] transition-colors hover:text-[#4A7FC1]">Why Us</a>
            <a href="#who-we-serve" className="text-sm font-medium text-[#1C2E4A] transition-colors hover:text-[#4A7FC1]">Who We Serve</a>
            <a href="#reviews" className="text-sm font-medium text-[#1C2E4A] transition-colors hover:text-[#4A7FC1]">Reviews</a>
            <a href="#faq" className="text-sm font-medium text-[#1C2E4A] transition-colors hover:text-[#4A7FC1]">FAQ</a>
            <a href="#service-area" className="text-sm font-medium text-[#1C2E4A] transition-colors hover:text-[#4A7FC1]">Service Area</a>
          </div>

          {/* Right: Phone CTA */}
          <div className="flex items-center flex-shrink-0">
            <a
              href={`tel:${PHONE}`}
              className="flex items-center gap-2 bg-[#4A7FC1] hover:bg-[#1C2E4A] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <Phone size={15} />
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>

        {/* Mobile layout: Call Now left | Logo center | Hamburger right */}
        <div className="flex md:hidden items-center px-4 relative" style={{ height: '69px', width: '100%' }}>
          {/* Left: Call Now */}
          <a
            href={`tel:${PHONE}`}
            className="flex items-center gap-1.5 bg-[#4A7FC1] text-white text-xs font-semibold px-3 py-2 rounded-full flex-shrink-0"
          >
            <Phone size={13} />
            Call Now
          </a>

          {/* Center: Logo (absolutely centered) */}
          <a href="#top" className="absolute left-1/2 -translate-x-1/2 flex items-center">
            <img
              src={LOGO_URL}
              alt="Blue Lion Junk Solutions"
              style={{ width: '80px', height: '66px', objectFit: 'contain' }}
            />
          </a>

          {/* Right: Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="ml-auto p-1.5 rounded text-[#1C2E4A] flex-shrink-0"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="px-4 py-4 flex flex-col gap-3">
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-[#1C2E4A] font-medium py-2 border-b border-gray-100">Services</a>
              <a href="#why-us" onClick={() => setMobileMenuOpen(false)} className="text-[#1C2E4A] font-medium py-2 border-b border-gray-100">Why Us</a>
              <a href="#who-we-serve" onClick={() => setMobileMenuOpen(false)} className="text-[#1C2E4A] font-medium py-2 border-b border-gray-100">Who We Serve</a>
              <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="text-[#1C2E4A] font-medium py-2 border-b border-gray-100">Reviews</a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-[#1C2E4A] font-medium py-2 border-b border-gray-100">FAQ</a>
              <a href="#service-area" onClick={() => setMobileMenuOpen(false)} className="text-[#1C2E4A] font-medium py-2 border-b border-gray-100">Service Area</a>
              <a href={`mailto:${EMAIL}`} onClick={() => setMobileMenuOpen(false)} className="text-[#4A7FC1] font-medium py-2">{EMAIL}</a>
            </div>
          </div>
        )}
      </nav>

      {/* ── HERO SECTION ── */}
      <section id="top" className="relative min-h-screen flex items-center overflow-hidden pt-16">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${HERO_BG}')` }}
        />
        {/* Overlay — left-heavy gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C2E4A]/85 via-[#1C2E4A]/55 to-[#1C2E4A]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C2E4A]/40 via-transparent to-[#1C2E4A]/20" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-32 grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="slide-in-left">
            {/* Badge */}


            {/* Headline */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4"
              style={{ fontFamily: "'Proza Libre', serif" }}
            >
              We Remove the Mess.
              <br />
              <span className="text-[#5B9BD5] italic">You Reclaim the Kingdom.</span>
            </h1>

            <p className="text-blue-100 text-lg leading-relaxed mb-8 max-w-lg">
              Professional junk removal, demolition & hauling for homeowners, property managers, and real estate professionals throughout Brevard County. Same-day service available.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`tel:${PHONE}`}
                className="phone-pulse inline-flex items-center justify-center gap-3 bg-[#4A7FC1] hover:bg-[#5B9BD5] text-white font-bold text-lg px-8 py-4 rounded-full transition-all duration-200 shadow-xl hover:shadow-2xl"
              >
                <Phone size={20} />
                Call Now — Free Estimate
              </a>
              <button
                onClick={() => setQuoteOpen(true)}
                className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border border-white/40 text-white font-semibold px-7 py-4 rounded-full transition-all duration-200 backdrop-blur-sm"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                Get a Quote
              </button>
            </div>

            {/* Quick Trust Signals */}
            <div className="flex flex-wrap gap-4 mt-8">
              {["Same-Day Service", "Free Estimates", "Family Owned", "Serving Brevard County"].map((item) => (
                <div key={item} className="flex items-center gap-1.5 text-blue-200 text-sm">
                  <CheckCircle size={14} className="text-[#5B9BD5]" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Logo Panel */}
          <div className="hidden md:flex flex-col items-center justify-center fade-up">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-[#4A7FC1]/10 blur-3xl scale-150" />
              <img
                src={LOGO_URL}
                alt="Blue Lion Junk Solutions"
                className="relative w-72 lg:w-80 drop-shadow-2xl"
                style={{ background: 'rgba(255,255,255,0.92)', borderRadius: '1.5rem', padding: '1.5rem' }}
              />
            </div>
            {/* Discount Badge */}
            <div className="mt-6 bg-[#4A7FC1] text-white text-center px-8 py-4 rounded-2xl shadow-xl border border-white/20">
              <p className="text-2xl font-bold" style={{ fontFamily: "'Proza Libre', serif" }}>$20 OFF</p>
              <p className="text-sm text-blue-100">Your First Service</p>
            </div>
          </div>
        </div>

        {/* Mobile Discount Badge */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 md:hidden bg-[#4A7FC1] text-white text-center px-6 py-3 rounded-xl shadow-xl z-10">
          <p className="text-xl font-bold" style={{ fontFamily: "'Proza Libre', serif" }}>$20 OFF Your First Service</p>
        </div>
      </section>



      {/* ── URGENCY BADGE ── */}
      <div className="bg-[#4A7FC1] py-2.5 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-center gap-2 text-white text-sm font-semibold text-center flex-wrap">
          <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-yellow-400"></span>
          </span>
          <span className="whitespace-nowrap">
            <span className="font-black text-yellow-300">{slotsLeft} same-day slot{slotsLeft > 1 ? 's' : ''}</span>{" still available today —"}
          </span>
          <a href={`tel:${PHONE}`} className="underline underline-offset-2 hover:text-yellow-300 transition-colors whitespace-nowrap">Call now to book</a>
        </div>
      </div>

      {/* ── TRUST BAR ── */}
      <section
        ref={trustBar.ref}
        className="bg-[#1C2E4A] py-10"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Clock, label: "Same-Day Service", sub: "Available" },
              { icon: CheckCircle, label: "Free Estimates", sub: "No Obligation" },
              { icon: Users, label: "Family Owned", sub: "& Operated" },
              { icon: Truck, label: "Volume-Based", sub: "Transparent Pricing" },
            ].map(({ icon: Icon, label, sub }, i) => (
              <div
                key={label}
                className={`flex flex-col items-center text-center transition-all duration-500 ${
                  trustBar.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-full bg-[#4A7FC1]/20 flex items-center justify-center mb-3">
                  <Icon size={22} className="text-[#5B9BD5]" />
                </div>
                <p className="text-white font-semibold text-sm">{label}</p>
                <p className="text-blue-300 text-xs">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES SECTION ── */}
      <section id="services" ref={servicesSection.ref} className="py-20 bg-[#FAFAF8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className={`text-center mb-4 transition-all duration-700 ${servicesSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <SectionTitle>Our Services</SectionTitle>
            <p className="text-gray-500 text-base max-w-xl mx-auto mt-3">
              Full-service junk removal and demolition throughout Brevard County. Volume-based pricing — you only pay for what we haul.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {services.map(({ icon: Icon, title, description, highlight }, i) => (
              <div
                key={title}
                className={`group relative bg-white rounded-2xl p-7 border transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${
                  highlight
                    ? "border-[#4A7FC1]/40 shadow-md"
                    : "border-gray-100 shadow-sm hover:border-[#4A7FC1]/30"
                } ${servicesSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {highlight && (
                  <div className="absolute top-4 right-4 bg-[#4A7FC1] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                    Popular
                  </div>
                )}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors ${highlight ? "bg-[#4A7FC1] text-white" : "bg-[#EEF4FB] text-[#4A7FC1] group-hover:bg-[#4A7FC1] group-hover:text-white"}`}>
                  <Icon size={22} />
                </div>
                <h3 className="text-[#1C2E4A] font-bold text-lg mb-2" style={{ fontFamily: "'Proza Libre', serif" }}>
                  {title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
                <div className="mt-5 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => setQuoteOpen(true)}
                    className="text-[#4A7FC1] text-sm font-semibold hover:text-[#1C2E4A] transition-colors flex items-center gap-1.5"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                    Get a Quote
                  </button>
                </div>
              </div>
            ))}

            {/* Last card — CTA */}
            <div
              className={`bg-[#1C2E4A] rounded-2xl p-7 flex flex-col justify-between transition-all duration-500 ${
                servicesSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "400ms" }}
            >
              <div>
                <p className="text-blue-200 text-xs font-semibold uppercase tracking-widest mb-3">Don't see your item?</p>
                <h3 className="text-white text-2xl font-bold mb-3" style={{ fontFamily: "'Proza Libre', serif" }}>
                  We Haul Almost Anything
                </h3>
                <p className="text-blue-200 text-sm leading-relaxed">
                  Storage unit cleanouts, electronic waste, construction debris, commercial cleanouts — just call and ask.
                </p>
              </div>
              <a
                href={`tel:${PHONE}`}
                className="mt-6 inline-flex items-center justify-center gap-2 bg-[#4A7FC1] hover:bg-[#5B9BD5] text-white font-bold px-6 py-3.5 rounded-full transition-all duration-200 shadow-lg"
              >
                <Phone size={16} />
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>



      {/* ── 3 EASY STEPS ── */}
      <section ref={easyStepsSection.ref} className="py-20 bg-[#1C2E4A] relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #4A7FC1 0%, transparent 50%), radial-gradient(circle at 80% 20%, #5B9BD5 0%, transparent 40%)' }} />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <div className={`text-center mb-14 transition-all duration-700 ${easyStepsSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <p className="text-[#5B9BD5] text-sm font-bold uppercase tracking-widest mb-3">Too Much Junk?</p>
            <SectionTitle light>
              3 Easy Steps
            </SectionTitle>
            <p className="text-blue-200 text-base max-w-md mx-auto mt-3">
              Getting rid of your junk has never been simpler.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: '1', icon: '📱', label: 'Text a Photo', desc: 'Snap a photo of your junk and text it to us. We\'ll give you a fast, fair estimate — no obligation.' },
              { num: '2', icon: '💬', label: 'Receive Estimate', desc: 'We\'ll call you back quickly with a transparent, upfront price. No hidden fees, ever.' },
              { num: '3', icon: '🚛', label: 'We Haul It Away!', desc: 'Our professional crew arrives on time and clears everything out. You sit back and relax.' },
            ].map(({ num, icon, label, desc }, i) => (
              <div
                key={num}
                className={`relative flex flex-col items-center text-center transition-all duration-600 ${easyStepsSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                {/* Connector line between steps */}
                {i < 2 && (
                  <div className="hidden md:block absolute top-10 left-[calc(50%+3rem)] w-[calc(100%-6rem)] h-px bg-[#4A7FC1]/40 z-0" />
                )}
                <div className="relative z-10 w-20 h-20 rounded-full bg-[#4A7FC1] flex items-center justify-center mb-6 shadow-lg shadow-[#4A7FC1]/30">
                  <span className="text-3xl">{icon}</span>
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-yellow-400 text-[#1C2E4A] text-xs font-black flex items-center justify-center">{num}</div>
                </div>
                <h3 className="text-white text-xl font-bold mb-3" style={{ fontFamily: "'Proza Libre', serif" }}>{label}</h3>
                <p className="text-blue-200 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className={`mt-14 text-center transition-all duration-700 delay-500 ${easyStepsSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center gap-3 bg-yellow-400 hover:bg-yellow-300 text-[#1C2E4A] font-black text-lg px-10 py-4 rounded-full transition-all duration-200 shadow-xl shadow-yellow-400/30"
            >
              <Phone size={20} />
              {PHONE_DISPLAY}
            </a>
            <p className="text-blue-300 text-xs mt-3">Text or call — we respond fast!</p>
          </div>
        </div>
      </section>

      {/* ── VALET TRASH ── */}
      <section ref={valetTrashSection.ref} className="py-20 bg-[#F0F4FA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className={`transition-all duration-700 ${valetTrashSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <SectionTitle>Valet Trash Services</SectionTitle>
            <p className="text-center text-gray-500 text-base max-w-xl mx-auto mt-3 mb-14">
              The #1 luxury amenity residents love — and a smart revenue stream for your association.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Left: Content */}
            <div className={`transition-all duration-700 ${valetTrashSection.inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
              <div className="inline-flex items-center gap-2 bg-[#4A7FC1]/10 text-[#4A7FC1] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
                <span>🏆</span> Luxury Community Amenity
              </div>
              <h3 className="text-[#1C2E4A] text-2xl md:text-3xl font-bold mb-5 leading-snug" style={{ fontFamily: "'Proza Libre', serif" }}>
                Ready to elevate your community while creating an additional revenue stream?
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our valet trash service provides trash bins and convenient <strong>door-to-door pickup up to 5 days per week</strong>, improving resident satisfaction while keeping your property clean, organized, and clutter-free.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  'Door-to-door pickup up to 5 days/week',
                  'Trash bins provided for residents',
                  'Improves resident satisfaction & retention',
                  'Creates an additional revenue stream for your HOA',
                  'Keeps your property clean & clutter-free',
                  'Recycling & bulk trash removal available',
                  'Pet park services & dumpster overflow management',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#4A7FC1] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle size={12} className="text-white" />
                    </div>
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setQuoteOpen(true)}
                className="inline-flex items-center gap-2 bg-[#1C2E4A] hover:bg-[#4A7FC1] text-white font-bold px-8 py-4 rounded-full transition-all duration-200 shadow-lg"
              >
                Contact Us to Learn More
              </button>
            </div>
            {/* Right: Highlight card */}
            <div
              className={`transition-all duration-700 delay-200 ${valetTrashSection.inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
            >
              <div className="bg-[#1C2E4A] rounded-3xl p-8 md:p-10 text-center shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 70% 30%, #4A7FC1 0%, transparent 60%)' }} />
                <div className="relative z-10">
                  <div className="text-6xl mb-6">🗑️</div>
                  <h4 className="text-white text-2xl font-bold mb-4" style={{ fontFamily: "'Proza Libre', serif" }}>
                    Valet Trash
                  </h4>
                  <p className="text-blue-200 text-sm leading-relaxed mb-8">
                    The luxury amenity that makes your community stand out — and makes your association money.
                  </p>
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {[
                      { num: '5x', label: 'Pickups/Week' },
                      { num: '100%', label: 'Door-to-Door' },
                      { num: '$$$', label: 'Revenue for HOA' },
                      { num: '⭐', label: 'Residents Love It' },
                    ].map(({ num, label }) => (
                      <div key={label} className="bg-white/10 rounded-2xl p-4">
                        <div className="text-yellow-400 text-2xl font-black mb-1" style={{ fontFamily: "'Proza Libre', serif" }}>{num}</div>
                        <div className="text-blue-200 text-xs">{label}</div>
                      </div>
                    ))}
                  </div>
                  <a
                    href={`tel:${PHONE}`}
                    className="inline-flex items-center gap-2 bg-[#4A7FC1] hover:bg-[#5B9BD5] text-white font-bold px-6 py-3.5 rounded-full transition-all duration-200 w-full justify-center"
                  >
                    <Phone size={16} />
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section id="why-us" ref={whySection.ref} className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className={`transition-all duration-700 ${whySection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <SectionTitle>Why Choose Blue Lion?</SectionTitle>
            <p className="text-center text-gray-500 text-base max-w-xl mx-auto mt-3 mb-14">
              We’re not just muscle — we’re problem solvers. A local family business with professional-grade experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Team Photo + Story */}
            <div
              className={`transition-all duration-700 ${whySection.inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl mb-8">
                <img
                  src={TEAM_PHOTO}
                  alt="Andy and Joana — founders of Blue Lion Junk Solutions"
                  className="w-full object-cover"
                  style={{ maxHeight: '420px', objectPosition: 'top' }}
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1C2E4A]/90 to-transparent p-6">
                  <p className="text-white font-bold text-lg" style={{ fontFamily: "'Proza Libre', serif" }}>Andy &amp; Joana</p>
                  <p className="text-blue-200 text-sm">Founders — Blue Lion Junk Solutions</p>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Blue Lion Junk Solutions is a <strong>licensed and insured, locally owned family business</strong> founded by Andy and Joana, proud parents of three — Hazel, Olivia, and Lennox.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                What truly sets us apart is our professional background in property management, maintenance management, and real estate. Joana served as a <strong>Property Manager and Licensed Community Association Manager (LCAM)</strong>, while Andy worked as a <strong>Maintenance Supervisor with over 10 years of experience</strong> overseeing property operations, maintenance teams, and resident services.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Because of this experience, we understand exactly what Property Owners, Managers, and Real Estate Professionals need: clean, safe, well-maintained spaces that protect property value and maximize revenue.
              </p>
            </div>

            {/* Right: Checkmarks + CTA */}
            <div
              className={`transition-all duration-700 delay-200 ${whySection.inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
            >
              <div className="space-y-4 mb-10">
                {[
                  { icon: Shield, title: 'Licensed &amp; Insured', desc: 'Fully licensed and insured for your peace of mind on every job.' },
                  { icon: CheckCircle, title: 'Fast, Reliable &amp; Affordable', desc: 'We show up on time, get the job done right, and price fairly.' },
                  { icon: Users, title: 'Local Family-Owned Business', desc: 'We treat every job like it’s our own home — personal care on every project.' },
                  { icon: Building2, title: 'Property Management &amp; Real Estate Experience', desc: 'We understand what property managers and realtors need to protect value and revenue.' },
                  { icon: Star, title: 'Luxury High-Rise Maintenance Background', desc: 'Over 10 years of professional maintenance and operations experience.' },
                  { icon: Clock, title: 'Trusted by Property Managers, Realtors &amp; Homeowners', desc: 'Brevard County’s go-to junk removal partner since day one.' },
                ].map(({ icon: Icon, title, desc }, i) => (
                  <div
                    key={title}
                    className={`flex gap-4 items-start p-4 rounded-xl border border-gray-100 bg-[#FAFAF8] hover:border-[#4A7FC1]/30 hover:shadow-md transition-all duration-500 ${
                      whySection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                    }`}
                    style={{ transitionDelay: `${i * 80}ms` }}
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#1C2E4A] flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-[#5B9BD5]" />
                    </div>
                    <div>
                      <h4 className="text-[#1C2E4A] font-bold text-sm mb-0.5" style={{ fontFamily: "'Proza Libre', serif" }} dangerouslySetInnerHTML={{ __html: title }} />
                      <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${PHONE}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#4A7FC1] hover:bg-[#1C2E4A] text-white font-bold px-6 py-4 rounded-full transition-all duration-200 shadow-lg"
                >
                  <Phone size={18} />
                  {PHONE_DISPLAY}
                </a>
                <button
                  onClick={() => setQuoteOpen(true)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#1C2E4A] hover:bg-[#4A7FC1] text-white font-bold px-6 py-4 rounded-full transition-all duration-200"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                  Get a Free Quote
                </button>
              </div>
              <p className="text-gray-400 text-xs mt-3 text-center">Text a photo for a fast free quote today!</p>
            </div>
          </div>
        </div>
      </section>



      {/* ── WE SERVE ── */}
      <section id="who-we-serve" ref={audienceSection.ref} className="py-20 bg-[#F0F4FA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className={`text-center mb-14 transition-all duration-700 ${audienceSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <SectionTitle>Who We Serve</SectionTitle>
            <p className="text-gray-500 text-base max-w-xl mx-auto mt-3">
              From property managers to homeowners — Blue Lion Junk Solutions is the trusted partner for anyone who needs reliable junk removal in Brevard County.
            </p>
          </div>

          {/* Row 1: first 3 cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
            {audiences.slice(0, 3).map(({ icon: Icon, title, desc, badge, primary }, i) => (
              <div
                key={title}
                className={`relative rounded-2xl p-6 flex flex-col transition-all duration-500 hover:-translate-y-1 hover:shadow-xl ${
                  primary
                    ? "bg-[#1C2E4A] text-white shadow-lg"
                    : "bg-white border border-gray-100 shadow-sm hover:border-[#4A7FC1]/30"
                } ${audienceSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#4A7FC1] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full whitespace-nowrap">
                    {badge}
                  </div>
                )}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${primary ? "bg-[#4A7FC1]/30" : "bg-[#EEF4FB]"}`}>
                  <Icon size={22} className={primary ? "text-[#5B9BD5]" : "text-[#4A7FC1]"} />
                </div>
                <h4
                  className={`font-bold text-lg mb-2 ${primary ? "text-white" : "text-[#1C2E4A]"}`}
                  style={{ fontFamily: "'Proza Libre', serif" }}
                >
                  {title}
                </h4>
                <p className={`text-sm leading-relaxed flex-1 ${primary ? "text-blue-200" : "text-gray-500"}`}>{desc}</p>
                <button
                  onClick={() => setQuoteOpen(true)}
                  className={`mt-5 text-sm font-semibold flex items-center gap-1.5 transition-colors ${
                    primary ? "text-[#5B9BD5] hover:text-white" : "text-[#4A7FC1] hover:text-[#1C2E4A]"
                  }`}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                  Get a Quote
                </button>
              </div>
            ))}
          </div>

          {/* Row 2: last 2 cards centered */}
          <div className="flex justify-center gap-5">
            {audiences.slice(3).map(({ icon: Icon, title, desc, badge, primary }, i) => (
              <div
                key={title}
                className={`relative rounded-2xl p-6 flex flex-col transition-all duration-500 hover:-translate-y-1 hover:shadow-xl w-full lg:w-[calc(33.333%-10px)] ${
                  primary
                    ? "bg-[#1C2E4A] text-white shadow-lg"
                    : "bg-white border border-gray-100 shadow-sm hover:border-[#4A7FC1]/30"
                } ${audienceSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${(i + 3) * 80}ms`, maxWidth: '400px' }}
              >
                {badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#4A7FC1] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full whitespace-nowrap">
                    {badge}
                  </div>
                )}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${primary ? "bg-[#4A7FC1]/30" : "bg-[#EEF4FB]"}`}>
                  <Icon size={22} className={primary ? "text-[#5B9BD5]" : "text-[#4A7FC1]"} />
                </div>
                <h4
                  className={`font-bold text-lg mb-2 ${primary ? "text-white" : "text-[#1C2E4A]"}`}
                  style={{ fontFamily: "'Proza Libre', serif" }}
                >
                  {title}
                </h4>
                <p className={`text-sm leading-relaxed flex-1 ${primary ? "text-blue-200" : "text-gray-500"}`}>{desc}</p>
                <button
                  onClick={() => setQuoteOpen(true)}
                  className={`mt-5 text-sm font-semibold flex items-center gap-1.5 transition-colors ${
                    primary ? "text-[#5B9BD5] hover:text-white" : "text-[#4A7FC1] hover:text-[#1C2E4A]"
                  }`}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                  Get a Quote
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BEFORE / AFTER ── */}
      <section ref={beforeAfterSection.ref} className="py-20 bg-[#FAFAF8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className={`text-center mb-14 transition-all duration-700 ${beforeAfterSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <SectionTitle>The Blue Lion Difference</SectionTitle>
            <p className="text-gray-500 text-base max-w-xl mx-auto mt-3">
              We don't just remove junk — we transform spaces. See what a difference a single call can make.
            </p>
          </div>

          <div
            className={`rounded-2xl overflow-hidden shadow-2xl transition-all duration-700 ${
              beforeAfterSection.inView ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <img
              src={BEFORE_AFTER_BG}
              alt="Before and after garage cleanout by Blue Lion Junk Solutions"
              className="w-full object-cover max-h-[480px]"
            />
          </div>

          <div className="mt-10 grid sm:grid-cols-3 gap-6 text-center">
            {[
              { num: "1", label: "Call or Text", desc: "Get a free estimate over the phone. No hidden fees, no surprises." },
              { num: "2", label: "We Show Up", desc: "Same-day or scheduled — our professional team arrives on time." },
              { num: "3", label: "You Reclaim the Space", desc: "We haul it all away. You're left with a clean, clear property." },
            ].map(({ num, label, desc }, i) => (
              <div
                key={num}
                className={`flex flex-col items-center transition-all duration-500 ${
                  beforeAfterSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="w-14 h-14 rounded-full bg-[#1C2E4A] text-white text-2xl font-bold flex items-center justify-center mb-4" style={{ fontFamily: "'Proza Libre', serif" }}>
                  {num}
                </div>
                <h4 className="text-[#1C2E4A] font-bold text-lg mb-1" style={{ fontFamily: "'Proza Libre', serif" }}>{label}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS CAROUSEL ── */}
      <div id="reviews"><ReviewsCarousel /></div>

      {/* ── FAQ SECTION ── */}
      <section id="faq" ref={faqSection.ref} className="py-20 bg-[#FAFAF8]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className={`text-center mb-12 transition-all duration-700 ${faqSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <SectionTitle>Frequently Asked Questions</SectionTitle>
            <p className="text-gray-500 text-base max-w-xl mx-auto mt-3">
              Everything you need to know before booking your junk removal.
            </p>
          </div>
          <div className="space-y-3">
            {[
              {
                q: "How does volume-based pricing work?",
                a: "We price based on how much space your junk takes up in our truck — not by the number of items. The more you have, the more you save per item. We give you a free, no-obligation estimate on the spot before we start."
              },
              {
                q: "Do you offer same-day service?",
                a: "Yes! We offer same-day service based on availability. Call us early in the day and we'll do our best to get to you that same day. We serve all of Brevard County, FL."
              },
              {
                q: "What items do you remove?",
                a: "We remove almost everything — furniture, appliances, mattresses, electronics, construction debris, yard waste, and more. We handle full garage, attic, shed, and estate cleanouts. Not sure if we take it? Just call and ask!"
              },
              {
                q: "Do I need to be home during the pickup?",
                a: "Not necessarily. As long as we can access the items and you've approved the estimate, we can complete the job without you being present. We'll send you confirmation once everything is hauled away."
              },
              {
                q: "How do I get the $20 OFF my first service?",
                a: "Simply mention the $20 OFF offer when you call or fill out our quote form. The discount is automatically applied to your first service — no coupon code needed."
              },
              {
                q: "Do you serve all of Brevard County?",
                a: "Yes! We serve all cities in Brevard County including Melbourne, Palm Bay, Titusville, Cocoa, Rockledge, Viera, Merritt Island, Cocoa Beach, Cape Canaveral, and more."
              },
            ].map(({ q, a }, i) => (
              <FAQItem key={i} question={q} answer={a} delay={i * 60} inView={faqSection.inView} />
            ))}
          </div>
          <div className={`mt-10 text-center transition-all duration-700 delay-300 ${faqSection.inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <p className="text-gray-500 text-sm mb-4">Still have questions? We're happy to help.</p>
            <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center gap-2 bg-[#1C2E4A] hover:bg-[#4A7FC1] text-white font-bold px-8 py-3.5 rounded-full transition-all duration-200 shadow-md"
            >
              <Phone size={16} />
              Call Us — (321) 770-8085
            </a>
          </div>
        </div>
      </section>

      {/* ── MAIN CTA STRIP ── */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${CTA_BG}')` }}
        />
        <div className="absolute inset-0 bg-[#1C2E4A]/90" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#5B9BD5] text-xs font-bold uppercase tracking-widest mb-4">Ready to Reclaim Your Space?</p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Proza Libre', serif" }}
          >
            Call Today & We'll Haul It Away
          </h2>
          {/* $20 OFF Highlight Box */}
          <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 backdrop-blur-sm rounded-2xl px-6 py-4 mb-8">
            <div className="bg-[#4A7FC1] text-white font-black text-3xl px-5 py-2 rounded-xl" style={{ fontFamily: "'Proza Libre', serif" }}>$20 OFF</div>
            <div className="text-left">
              <p className="text-white font-bold text-base">Your First Service</p>
              <p className="text-blue-200 text-sm">Call today to claim this offer!</p>
            </div>
          </div>
          <p className="text-blue-200 text-lg mb-10 max-w-xl mx-auto">
            Free estimates, same-day service available, volume-based pricing. Serving all of Brevard County, FL.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={`tel:${PHONE}`}
              className="phone-pulse inline-flex items-center gap-3 bg-[#4A7FC1] hover:bg-[#5B9BD5] text-white font-bold text-2xl px-10 py-5 rounded-full transition-all duration-200 shadow-2xl"
            >
              <Phone size={26} />
              {PHONE_DISPLAY}
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-7 py-4 rounded-full transition-all duration-200 backdrop-blur-sm text-sm"
            >
              <Mail size={16} />
              {EMAIL}
            </a>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-6">
            {["Free Estimates", "Same-Day Available", "Volume-Based Pricing", "Brevard County"].map((item) => (
              <div key={item} className="flex items-center gap-1.5 text-blue-200 text-sm">
                <CheckCircle size={14} className="text-[#5B9BD5]" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE AREA ── */}
      <section id="service-area" ref={serviceAreaSection.ref} className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className={`text-center mb-10 transition-all duration-700 ${serviceAreaSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <SectionTitle>Service Area</SectionTitle>
            <p className="text-gray-500 text-base max-w-xl mx-auto mt-3">
              Blue Lion Junk Solutions proudly serves all cities throughout Brevard County, Florida. Based in Melbourne, FL. Click any pin to learn more.
            </p>
          </div>

          {/* Interactive Google Map */}
          <div className={`transition-all duration-700 mb-10 ${serviceAreaSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <ServiceAreaMap />
          </div>

          {/* Cities grid below map */}
          <div className={`transition-all duration-700 ${serviceAreaSection.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`} style={{ transitionDelay: "200ms" }}>
            <h3 className="text-[#1C2E4A] font-bold text-lg mb-4 text-center" style={{ fontFamily: "'Proza Libre', serif" }}>
              Cities We Serve
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {brevardCities.map((city, i) => (
                <div
                  key={city}
                  className={`flex items-center gap-2 bg-[#F0F4FA] rounded-lg px-3 py-2 transition-all duration-300 ${
                    serviceAreaSection.inView ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ transitionDelay: `${i * 30}ms` }}
                >
                  <MapPin size={11} className="text-[#4A7FC1] flex-shrink-0" />
                  <span className="text-[#1C2E4A] text-xs font-medium">{city}</span>
                </div>
              ))}
            </div>
            <p className="text-gray-400 text-xs mt-3 text-center italic">...and all surrounding Brevard County communities</p>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#1C2E4A] pt-14 pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
            {/* Brand */}
            <div>
              <img src={LOGO_URL} alt="Blue Lion Junk Solutions" className="h-16 mb-4" style={{ background: 'rgba(255,255,255,0.9)', borderRadius: '0.75rem', padding: '0.5rem' }} />
              <p className="text-blue-200 text-sm leading-relaxed max-w-xs">
                Professional junk removal, demolition & hauling serving all of Brevard County, FL. Family owned and operated.
              </p>
              <div className="flex gap-3 mt-5">
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#4A7FC1] flex items-center justify-center transition-colors"
                >
                  <Facebook size={16} className="text-white" />
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h5 className="text-white font-bold text-sm uppercase tracking-widest mb-4">Services</h5>
              <ul className="flex flex-col gap-2">
                {["Demolition & Hauling", "Furniture & Appliance Removal", "Garage, Attic & Shed Clean Outs", "Real Estate & Estate Clean Outs", "Property Management Services"].map((s) => (
                  <li key={s}>
                    <a href="#services" className="text-blue-200 text-sm hover:text-white transition-colors flex items-center gap-2">
                      <CheckCircle size={12} className="text-[#4A7FC1]" />
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h5 className="text-white font-bold text-sm uppercase tracking-widest mb-4">Contact</h5>
              <div className="flex flex-col gap-3">
                <a href={`tel:${PHONE}`} className="flex items-center gap-2 text-blue-200 hover:text-white transition-colors text-sm">
                  <Phone size={14} className="text-[#4A7FC1]" />
                  {PHONE_DISPLAY}
                </a>
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 text-blue-200 hover:text-white transition-colors text-sm break-all">
                  <Mail size={14} className="text-[#4A7FC1]" />
                  {EMAIL}
                </a>
                <div className="flex items-center gap-2 text-blue-200 text-sm">
                  <MapPin size={14} className="text-[#4A7FC1]" />
                  Melbourne, FL — Brevard County
                </div>
              </div>
              <div className="mt-6">
                <a
                  href={`tel:${PHONE}`}
                  className="inline-flex items-center gap-2 bg-[#4A7FC1] hover:bg-[#5B9BD5] text-white font-bold px-6 py-3 rounded-full transition-all duration-200 text-sm"
                >
                  <Phone size={15} />
                  Call for Free Estimate
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-blue-300 text-xs">
              © {new Date().getFullYear()} Blue Lion Junk Solutions. All rights reserved. Melbourne, FL. &nbsp;·&nbsp; bluelionjunksolutions.com
            </p>
            <p className="text-blue-400 text-xs italic" style={{ fontFamily: "'Proza Libre', serif" }}>
              "Call today & we'll haul it away!"
            </p>
          </div>
        </div>
      </footer>


    </div>
  );
}
