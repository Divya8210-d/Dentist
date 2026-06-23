"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const carouselImages = [
    "/hero_dentist_treatment.png",
    "/hero_modern_clinic.png",
    "/hero_dental_lobby.png",
  ];

  const [currentBg, setCurrentBg] = useState(0);

  // Auto-play carousel background every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % carouselImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [carouselImages.length]);

  useGSAP(
    () => {
      // 1. Hero Content Entrance Animations
      const tl = gsap.timeline();
      tl.from(".hero-anim-title", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      })
      .from(".hero-anim-text", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
      }, "-=0.5")
      .from(".hero-anim-btn", {
        scale: 0.9,
        opacity: 0,
        duration: 0.5,
        ease: "back.out(1.7)",
      }, "-=0.4")
      .from(".hero-anim-panel", {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out",
      }, "-=0.3");

      // 2. Scroll Trigger Reveal Animations for Sections
      const sections = gsap.utils.toArray(".gsap-reveal");
      sections.forEach((sec: any) => {
        const target = sec.querySelector(".relative.z-20") || sec.querySelector(":scope > div");
        if (target) {
          gsap.fromTo(
            target,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: {
                trigger: sec,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        }
      });
    },
    { scope: containerRef }
  );

  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Cosmetic Patient",
      text: "Dr. Vance completely transformed my smile with veneers. The process was stress-free and absolutely painless. Truly a world-class dental facility!",
      rating: 5,
    },
    {
      name: "Dr. David Miller",
      role: "Implant Patient",
      text: "As a physician, I am highly critical of clinical environments. demo exceeds all standards of hygiene, advanced tech, and patient hospitality.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "General Dental Patient",
      text: "I used to have severe dental anxiety. The team's aromatherapy, headphones, and gentle care completely cured my stress. Highly recommend!",
      rating: 5,
    },
    {
      name: "Marcus Chen",
      role: "Restorative Patient",
      text: "Outstanding digital crown process! Got my final crown on the same day with their digital scanners. Flawless fit and no messy putty.",
      rating: 5,
    },
  ];

  // Duplicate testimonials for seamless looping in horizontal scrolling marquee
  const marqueeItems = [...testimonials, ...testimonials, ...testimonials];

  const transformCases = [
    {
      title: "Porcelain Veneers",
      duration: "2 visits (3 weeks)",
      description: "Aesthetic veneers restoration for alignment, brightness, and a balanced smile.",
      image: "/smile_before_after.png",
      beforeText: "Before",
      afterText: "After Veneers",
    },
    {
      title: "Orthodontic Braces",
      duration: "18 months",
      description: "Corrective treatment resolving crowding and overbite structure.",
      image: "/smile_braces_before_after.png",
      beforeText: "Before",
      afterText: "After Braces",
    },
    {
      title: "Dental Implants",
      duration: "1 visit (Same Day)",
      description: "Single implant replacement providing structural strength and natural look.",
      image: "/smile_implant_before_after.png",
      beforeText: "Before",
      afterText: "After Implant",
    },
  ];

  // Duplicate cases for seamless looping in horizontal marquee
  const marqueeCases = [...transformCases, ...transformCases, ...transformCases];

  return (
    <div ref={containerRef} className="bg-transparent">
      {/* 1. HERO SECTION (Carousel background, text on left, translucent contact info, reduced roundness, full screen height) */}
      <section className="relative w-full min-h-screen flex flex-col justify-between pt-24 pb-8 md:pt-32 md:pb-12 overflow-hidden bg-on-surface rounded-b-2xl md:rounded-b-[2rem]">
        {/* Carousel Background Images */}
        <div className="absolute inset-0 z-0">
          {carouselImages.map((img, idx) => (
            <div
              key={img}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === currentBg ? "opacity-100 scale-100" : "opacity-0 scale-105"
              }`}
              style={{
                transitionProperty: "opacity, transform",
              }}
            >
              <Image
                src={img}
                alt={`Dental clinic background ${idx + 1}`}
                fill
                priority={idx === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ))}
          {/* Dark Overlay for Text Contrast */}
          <div className="absolute inset-0 bg-black/45 z-10" />
        </div>

        {/* Hero Content Container */}
        <div className="max-w-[1200px] w-full mx-auto px-gutter relative z-20 my-auto">
          <div className="text-white space-y-6 max-w-2xl text-left">
            <h1 className="hero-anim-title font-display-lg text-[44px] md:text-[68px] font-bold leading-[1.1] tracking-tight">
              Trusted Dental Care for Every Generation
            </h1>
            <p className="hero-anim-text text-white/90 text-lg md:text-xl font-body-lg">
              We combine modern technology with heartfelt service to ensure every generation receives the highest standard of dental care.
            </p>

            <div className="hero-anim-btn pt-2">
              <Link href="/appointment">
                <button className="bg-white text-deep-forest-text px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:opacity-90 active:scale-95 transition-all shadow-lg cursor-pointer">
                  Book Appointment
                  <span className="w-6 h-6 rounded-full bg-deep-forest-text text-white flex items-center justify-center">
                    <span className="material-symbols-outlined text-[14px] font-bold">
                      north_east
                    </span>
                  </span>
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Translucent Clinic Info Panel at bottom of Hero */}
        <div className="w-full max-w-[1200px] mx-auto px-gutter relative z-20 mt-auto pt-8">
          <div className="bg-white/5 backdrop-blur-xs border border-white/10 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-white text-left">
            <div className="hero-anim-panel flex items-center gap-3">
              <span className="material-symbols-outlined text-2xl text-[#d2f1ee]">location_on</span>
              <div>
                <p className="text-xs text-white/70 uppercase font-semibold">Address</p>
                <p className="text-sm font-bold">123 Serenity Way, Suite 400</p>
              </div>
            </div>
            <div className="hero-anim-panel flex items-center gap-3 border-t md:border-t-0 md:border-x border-white/10 md:px-6 pt-4 md:pt-0">
              <span className="material-symbols-outlined text-2xl text-[#d2f1ee]">call</span>
              <div>
                <p className="text-xs text-white/70 uppercase font-semibold">Contact Us</p>
                <p className="text-sm font-bold">(555) 234-5678 | care@demo.com</p>
              </div>
            </div>
            <div className="hero-anim-panel flex items-center gap-3 border-t md:border-t-0 border-white/10 pt-4 md:pt-0">
              <span className="material-symbols-outlined text-2xl text-[#d2f1ee]">schedule</span>
              <div>
                <p className="text-xs text-white/70 uppercase font-semibold">Hours</p>
                <p className="text-sm font-bold">Mon - Thu: 8 AM - 6 PM | Fri: 8 AM - 4 PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLINIC SPECIALTY & TECHNOLOGY INTRO (Transparent to show global gradient, reduced gap) */}
      <section className="gsap-reveal py-12 md:py-16 px-gutter radial-section-bg">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-3 text-left">
              <span className="text-primary font-label-md tracking-wider uppercase text-sm font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined">verified</span> Dental Diagnostics Center
              </span>
              <h2 className="font-display-lg text-[36px] md:text-[50px] font-bold text-deep-forest-text leading-tight">
                State-of-the-Art Diagnostics &amp; Specialty Care
              </h2>
            </div>
            <p className="font-body-lg text-body-lg text-secondary leading-relaxed text-left">
              demo is a center of modern excellence, specializing in restorative implantology, advanced prosthodontics, and smile cosmetic design. We utilize cutting-edge digital technology to deliver incredibly precise diagnostics and minimally invasive treatments.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left">
              <div className="flex gap-3 items-start">
                <span className="material-symbols-outlined text-primary text-2xl mt-1">center_focus_strong</span>
                <div>
                  <h4 className="font-headline-md text-base text-deep-forest-text font-bold">3D Cone Beam CT</h4>
                  <p className="text-secondary text-xs mt-1">High fidelity 3D jaw scans with 90% less radiation exposure.</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <span className="material-symbols-outlined text-primary text-2xl mt-1">scanner</span>
                <div>
                  <h4 className="font-headline-md text-base text-deep-forest-text font-bold">Intraoral 3D Scanners</h4>
                  <p className="text-secondary text-xs mt-1">Gag-free, rapid digital impressions for a flawless restoration fit.</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <span className="material-symbols-outlined text-primary text-2xl mt-1">waves</span>
                <div>
                  <h4 className="font-headline-md text-base text-deep-forest-text font-bold">Soft-Tissue Lasers</h4>
                  <p className="text-secondary text-xs mt-1">Virtually painless gum treatments promoting accelerated recovery.</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <span className="material-symbols-outlined text-primary text-2xl mt-1">spa</span>
                <div>
                  <h4 className="font-headline-md text-base text-deep-forest-text font-bold">Anxiety Elimination</h4>
                  <p className="text-secondary text-xs mt-1">Curated amenities designed to create a calming clinical sanctuary.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-lg group w-full max-w-[450px] lg:max-w-none mx-auto">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmhxjt5-cy2cVap_YcecmBCbTJZupVD3tfM_KlP_0-BZt7dX3E_2t0f6ojZj3pCFOxFhSUjSPIqAPHyWrvVcgbLeyFNlM7KPQCdkwiBxoLh8_eW8NotAkqba2u-Ik-Wzx3oxRIpBm3W7kX4OWsMw1MLWOyKmlbsllIBqc8GghWz0r9mbgDH9270uDuD7-ASWa1ypz8vZkaPS00Q6wWoQpcU4Z8n_WIqr4jP6iBFjnxRD6YfSJ9xpewT15VEnB-5hapdA6c62BSkDk"
              alt="Panoramic diagnostic dental X-ray screen"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover group-hover:scale-103 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#011F23]/60 to-transparent z-10" />
            <div className="absolute bottom-6 left-6 p-4 glass-effect rounded-xl z-20">
              <span className="text-primary font-bold font-label-md text-xs uppercase block">Next-Gen Treatment Rooms</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES SECTION (Dribbble Mint Redesign, reduced gap) */}
      <section className="gsap-reveal py-12 md:py-16 px-gutter radial-section-bg">
        <div className="max-w-[1200px] mx-auto">
          {/* Header layout: flex on desktop for title + button */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 mb-16">
            <div className="space-y-4 max-w-2xl text-left">
              <h2 className="font-display-lg text-[36px] md:text-[50px] font-bold text-deep-forest-text leading-tight">
                Comprehensive Smile Solutions for Every Need
              </h2>
              <p className="font-body-md text-body-md text-secondary">
                From routine checkups to complete smile makeovers, we've got you covered.
              </p>
            </div>
            <div className="shrink-0 text-left">
              <Link href="/services">
                <button className="border-2 border-[#1f656c] text-[#1f656c] hover:bg-[#1f656c] hover:text-white px-8 py-3.5 rounded-full font-bold transition-colors cursor-pointer text-sm">
                  Explore All Services
                </button>
              </Link>
            </div>
          </div>

          {/* 6-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1: General Dentistry */}
            <div className="group p-8 rounded-[2rem] bg-[#d2f1ee]/50 border border-[#b2e5e0]/30 hover:bg-[#d2f1ee]/70 transition-all duration-300 flex flex-col justify-between shadow-sm relative overflow-hidden hover:-translate-y-2">
              <svg className="absolute right-[-10%] bottom-[-10%] w-36 h-36 text-primary opacity-[0.05] fill-current pointer-events-none group-hover:scale-110 transition-transform duration-500" viewBox="0 0 24 24">
                <path d="M12 2C9.5 2 7 3.5 6 6c-1 2.5-1 5.5 0 8 .5 1.2 1.5 2.2 2.5 3 .8.6 1.5 1.4 1.5 2.5v1.5c0 .6.4 1 1 1h2c.6 0 1-.4 1-1v-1.5c0-1.1.7-1.9 1.5-2.5 1-.8 2-1.8 2.5-3 1-2.5 1-5.5 0-8-1-2.5-3.5-4-6-4z" />
              </svg>
              <div className="relative z-10 text-left">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm mb-6">
                  <svg className="w-6 h-6 text-primary fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C9.5 2 7 3.5 6 6c-1 2.5-1 5.5 0 8 .5 1.2 1.5 2.2 2.5 3 .8.6 1.5 1.4 1.5 2.5v1.5c0 .6.4 1 1 1h2c.6 0 1-.4 1-1v-1.5c0-1.1.7-1.9 1.5-2.5 1-.8 2-1.8 2.5-3 1-2.5 1-5.5 0-8-1-2.5-3.5-4-6-4z" />
                  </svg>
                </div>
                <h3 className="font-headline-md text-headline-md text-deep-forest-text mb-2 font-bold">General Dentistry</h3>
                <p className="font-body-md text-body-md text-secondary leading-relaxed">
                  Preventive care &amp; routine checkups for lifelong oral health.
                </p>
              </div>
              <div className="pt-8 relative z-10 text-left">
                <Link className="inline-flex items-center gap-2 text-primary font-bold font-label-md hover:gap-3 transition-all duration-200" href="/services">
                  Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Card 2: Cosmetic Dentistry */}
            <div className="group p-8 rounded-[2rem] bg-[#d2f1ee]/50 border border-[#b2e5e0]/30 hover:bg-[#d2f1ee]/70 transition-all duration-300 flex flex-col justify-between shadow-sm relative overflow-hidden hover:-translate-y-2">
              <svg className="absolute right-[-10%] bottom-[-10%] w-36 h-36 text-primary opacity-[0.05] fill-current pointer-events-none group-hover:scale-110 transition-transform duration-500" viewBox="0 0 24 24">
                <path d="M12 2C9.5 2 7 3.5 6 6c-1 2.5-1 5.5 0 8 .5 1.2 1.5 2.2 2.5 3 .8.6 1.5 1.4 1.5 2.5v1.5c0 .6.4 1 1 1h2c.6 0 1-.4 1-1v-1.5c0-1.1.7-1.9 1.5-2.5 1-.8 2-1.8 2.5-3 1-2.5 1-5.5 0-8-1-2.5-3.5-4-6-4z" />
              </svg>
              <div className="relative z-10 text-left">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm mb-6">
                  <svg className="w-6 h-6 text-primary fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C9.5 2 7 3.5 6 6c-1 2.5-1 5.5 0 8 .5 1.2 1.5 2.2 2.5 3 .8.6 1.5 1.4 1.5 2.5v1.5c0 .6.4 1 1 1h2c.6 0 1-.4 1-1v-1.5c0-1.1.7-1.9 1.5-2.5 1-.8 2-1.8 2.5-3 1-2.5 1-5.5 0-8-1-2.5-3.5-4-6-4z" />
                  </svg>
                </div>
                <h3 className="font-headline-md text-headline-md text-deep-forest-text mb-2 font-bold">Cosmetic Dentistry</h3>
                <p className="font-body-md text-body-md text-secondary leading-relaxed">
                  Whitening, veneers &amp; aesthetic treatments for a confident smile.
                </p>
              </div>
              <div className="pt-8 relative z-10 text-left">
                <Link className="inline-flex items-center gap-2 text-primary font-bold font-label-md hover:gap-3 transition-all duration-200" href="/services">
                  Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Card 3: Orthodontics */}
            <div className="group p-8 rounded-[2rem] bg-[#d2f1ee]/50 border border-[#b2e5e0]/30 hover:bg-[#d2f1ee]/70 transition-all duration-300 flex flex-col justify-between shadow-sm relative overflow-hidden hover:-translate-y-2">
              <svg className="absolute right-[-10%] bottom-[-10%] w-36 h-36 text-primary opacity-[0.05] fill-current pointer-events-none group-hover:scale-110 transition-transform duration-500" viewBox="0 0 24 24">
                <path d="M12 2C9.5 2 7 3.5 6 6c-1 2.5-1 5.5 0 8 .5 1.2 1.5 2.2 2.5 3 .8.6 1.5 1.4 1.5 2.5v1.5c0 .6.4 1 1 1h2c.6 0 1-.4 1-1v-1.5c0-1.1.7-1.9 1.5-2.5 1-.8 2-1.8 2.5-3 1-2.5 1-5.5 0-8-1-2.5-3.5-4-6-4z" />
              </svg>
              <div className="relative z-10 text-left">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm mb-6">
                  <svg className="w-6 h-6 text-primary fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C9.5 2 7 3.5 6 6c-1 2.5-1 5.5 0 8 .5 1.2 1.5 2.2 2.5 3 .8.6 1.5 1.4 1.5 2.5v1.5c0 .6.4 1 1 1h2c.6 0 1-.4 1-1v-1.5c0-1.1.7-1.9 1.5-2.5 1-.8 2-1.8 2.5-3 1-2.5 1-5.5 0-8-1-2.5-3.5-4-6-4z" />
                  </svg>
                </div>
                <h3 className="font-headline-md text-headline-md text-deep-forest-text mb-2 font-bold">Orthodontics</h3>
                <p className="font-body-md text-body-md text-secondary leading-relaxed">
                  Braces &amp; aligners to achieve perfect alignment.
                </p>
              </div>
              <div className="pt-8 relative z-10 text-left">
                <Link className="inline-flex items-center gap-2 text-primary font-bold font-label-md hover:gap-3 transition-all duration-200" href="/services">
                  Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Card 4: Paediatric Dentistry */}
            <div className="group p-8 rounded-[2rem] bg-[#d2f1ee]/50 border border-[#b2e5e0]/30 hover:bg-[#d2f1ee]/70 transition-all duration-300 flex flex-col justify-between shadow-sm relative overflow-hidden hover:-translate-y-2">
              <svg className="absolute right-[-10%] bottom-[-10%] w-36 h-36 text-primary opacity-[0.05] fill-current pointer-events-none group-hover:scale-110 transition-transform duration-500" viewBox="0 0 24 24">
                <path d="M12 2C9.5 2 7 3.5 6 6c-1 2.5-1 5.5 0 8 .5 1.2 1.5 2.2 2.5 3 .8.6 1.5 1.4 1.5 2.5v1.5c0 .6.4 1 1 1h2c.6 0 1-.4 1-1v-1.5c0-1.1.7-1.9 1.5-2.5 1-.8 2-1.8 2.5-3 1-2.5 1-5.5 0-8-1-2.5-3.5-4-6-4z" />
              </svg>
              <div className="relative z-10 text-left">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm mb-6">
                  <svg className="w-6 h-6 text-primary fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C9.5 2 7 3.5 6 6c-1 2.5-1 5.5 0 8 .5 1.2 1.5 2.2 2.5 3 .8.6 1.5 1.4 1.5 2.5v1.5c0 .6.4 1 1 1h2c.6 0 1-.4 1-1v-1.5c0-1.1.7-1.9 1.5-2.5 1-.8 2-1.8 2.5-3 1-2.5 1-5.5 0-8-1-2.5-3.5-4-6-4z" />
                  </svg>
                </div>
                <h3 className="font-headline-md text-headline-md text-deep-forest-text mb-2 font-bold">Paediatric Dentistry</h3>
                <p className="font-body-md text-body-md text-secondary leading-relaxed">
                  Gentle, friendly care for children of all ages in your city.
                </p>
              </div>
              <div className="pt-8 relative z-10 text-left">
                <Link className="inline-flex items-center gap-2 text-primary font-bold font-label-md hover:gap-3 transition-all duration-200" href="/services">
                  Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Card 5: Dental Implants */}
            <div className="group p-8 rounded-[2rem] bg-[#d2f1ee]/50 border border-[#b2e5e0]/30 hover:bg-[#d2f1ee]/70 transition-all duration-300 flex flex-col justify-between shadow-sm relative overflow-hidden hover:-translate-y-2">
              <svg className="absolute right-[-10%] bottom-[-10%] w-36 h-36 text-primary opacity-[0.05] fill-current pointer-events-none group-hover:scale-110 transition-transform duration-500" viewBox="0 0 24 24">
                <path d="M12 2C9.5 2 7 3.5 6 6c-1 2.5-1 5.5 0 8 .5 1.2 1.5 2.2 2.5 3 .8.6 1.5 1.4 1.5 2.5v1.5c0 .6.4 1 1 1h2c.6 0 1-.4 1-1v-1.5c0-1.1.7-1.9 1.5-2.5 1-.8 2-1.8 2.5-3 1-2.5 1-5.5 0-8-1-2.5-3.5-4-6-4z" />
              </svg>
              <div className="relative z-10 text-left">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm mb-6">
                  <svg className="w-6 h-6 text-primary fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C9.5 2 7 3.5 6 6c-1 2.5-1 5.5 0 8 .5 1.2 1.5 2.2 2.5 3 .8.6 1.5 1.4 1.5 2.5v1.5c0 .6.4 1 1 1h2c.6 0 1-.4 1-1v-1.5c0-1.1.7-1.9 1.5-2.5 1-.8 2-1.8 2.5-3 1-2.5 1-5.5 0-8-1-2.5-3.5-4-6-4z" />
                  </svg>
                </div>
                <h3 className="font-headline-md text-headline-md text-deep-forest-text mb-2 font-bold">Dental Implants</h3>
                <p className="font-body-md text-body-md text-secondary leading-relaxed">
                  Permanent solutions for missing teeth. Get your perfect solution.
                </p>
              </div>
              <div className="pt-8 relative z-10 text-left">
                <Link className="inline-flex items-center gap-2 text-primary font-bold font-label-md hover:gap-3 transition-all duration-200" href="/services">
                  Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Card 6: Emergency Care */}
            <div className="group p-8 rounded-[2rem] bg-[#d2f1ee]/50 border border-[#b2e5e0]/30 hover:bg-[#d2f1ee]/70 transition-all duration-300 flex flex-col justify-between shadow-sm relative overflow-hidden hover:-translate-y-2">
              <svg className="absolute right-[-10%] bottom-[-10%] w-36 h-36 text-primary opacity-[0.05] fill-current pointer-events-none group-hover:scale-110 transition-transform duration-500" viewBox="0 0 24 24">
                <path d="M12 2C9.5 2 7 3.5 6 6c-1 2.5-1 5.5 0 8 .5 1.2 1.5 2.2 2.5 3 .8.6 1.5 1.4 1.5 2.5v1.5c0 .6.4 1 1 1h2c.6 0 1-.4 1-1v-1.5c0-1.1.7-1.9 1.5-2.5 1-.8 2-1.8 2.5-3 1-2.5 1-5.5 0-8-1-2.5-3.5-4-6-4z" />
              </svg>
              <div className="relative z-10 text-left">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm mb-6">
                  <svg className="w-6 h-6 text-primary fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C9.5 2 7 3.5 6 6c-1 2.5-1 5.5 0 8 .5 1.2 1.5 2.2 2.5 3 .8.6 1.5 1.4 1.5 2.5v1.5c0 .6.4 1 1 1h2c.6 0 1-.4 1-1v-1.5c0-1.1.7-1.9 1.5-2.5 1-.8 2-1.8 2.5-3 1-2.5 1-5.5 0-8-1-2.5-3.5-4-6-4z" />
                  </svg>
                </div>
                <h3 className="font-headline-md text-headline-md text-deep-forest-text mb-2 font-bold">Emergency Care</h3>
                <p className="font-body-md text-body-md text-secondary leading-relaxed">
                  Fast relief when you need it most. We are ready to serve you 24/7.
                </p>
              </div>
              <div className="pt-8 relative z-10 text-left">
                <Link className="inline-flex items-center gap-2 text-primary font-bold font-label-md hover:gap-3 transition-all duration-200" href="/services">
                  Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DOCTOR BIOGRAPHY SECTION (Transparent background, reduced gap) */}
      <section className="gsap-reveal py-12 md:py-16 px-gutter radial-section-bg">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Doctor Image Block with Shifted Panel frame decoration */}
          <div className="lg:col-span-5 w-full max-w-[350px] lg:max-w-none mx-auto relative aspect-[4/5]">
            {/* Shifted backdrop panel frame */}
            <div className="absolute inset-0 bg-[#d2f1ee]/40 rounded-[2.5rem] translate-x-4 translate-y-4" />
            <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white hover:scale-[1.01] transition-transform duration-300 z-10">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCOrJ8VV-codjLnhXyJUnWeHJaMbXrIb4XxwiyN0dyuBVt-2gmpW9J25J0N_c9h_4pNXvUPiMGfluOlllhFVsRXJ9gDrB9ImXNj-0VqFO0Fk0byJ6An6-VMlK151F9TbpHN0tIWE1Fqa4-OuuK9XoOt5zVV-ZfdLJScFICkpIM6rbm0k9FPxLLKbvawm0v7RiWPX3ugh6ZWvw-trLqZFbfVHB_vNFBpAee7DCNoxaJutUsZcxfF3c4-f6O4h_7CYjdjtcSVW7yGQc"
                alt="Dr. Elena Vance, Lead Prosthodontist and Founder"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Credentials Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="text-primary font-label-md tracking-wider uppercase text-sm font-semibold flex items-center gap-2">
              <span className="material-symbols-outlined">award_star</span> Clinical Founder &amp; Leader
            </span>
            <div>
              <h2 className="font-display-lg text-[36px] md:text-[50px] font-bold text-deep-forest-text">
                Dr. Elena Vance
              </h2>
              <p className="text-primary font-semibold text-lg">Lead Prosthodontist &amp; Clinical Artistry Pioneer</p>
            </div>
            <p className="font-body-lg text-body-lg text-secondary leading-relaxed">
              Widely recognized for her pioneering work in **micro-dentistry**, Dr. Elena Vance uses surgical microscopes to perform restorations with sub-millimeter precision. Her clinical philosophy centers on biological compatibility, pain-free digital guided surgeries, and radical patient comfort, ensuring that elite medical care feels like a calming sanctuary.
            </p>
            <div className="space-y-4 pt-2 border-t border-outline-variant/30">
              <h4 className="font-headline-md text-base text-deep-forest-text font-bold uppercase tracking-wider">
                Ivy League Pedigree &amp; Board Specializations
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                {/* Harvard Card */}
                <div className="bg-white/70 backdrop-blur-sm p-5 rounded-2xl border border-outline-variant/30 shadow-sm flex flex-col justify-between group hover:translate-y-[-4px] transition-all duration-300">
                  <div className="space-y-3">
                    <span className="w-9 h-9 rounded-lg bg-[#d2f1ee] text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-lg">school</span>
                    </span>
                    <h5 className="font-headline-md text-sm font-bold text-deep-forest-text">Harvard-Engineered</h5>
                    <p className="text-secondary text-[11px] leading-relaxed">
                      Doctor of Dental Surgery (DDS) from Harvard School of Dental Medicine. Blending Ivy League diagnostics with patient comfort.
                    </p>
                  </div>
                </div>
                {/* Columbia Card */}
                <div className="bg-white/70 backdrop-blur-sm p-5 rounded-2xl border border-outline-variant/30 shadow-sm flex flex-col justify-between group hover:translate-y-[-4px] transition-all duration-300">
                  <div className="space-y-3">
                    <span className="w-9 h-9 rounded-lg bg-[#d2f1ee] text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-lg">workspace_premium</span>
                    </span>
                    <h5 className="font-headline-md text-sm font-bold text-deep-forest-text">Prosthodontic Master</h5>
                    <p className="text-secondary text-[11px] leading-relaxed">
                      Master of Science in Prosthodontics from Columbia University. Specialized in high-aesthetic veneer designs.
                    </p>
                  </div>
                </div>
                {/* ICOI Card */}
                <div className="bg-white/70 backdrop-blur-sm p-5 rounded-2xl border border-outline-variant/30 shadow-sm flex flex-col justify-between group hover:translate-y-[-4px] transition-all duration-300">
                  <div className="space-y-3">
                    <span className="w-9 h-9 rounded-lg bg-[#d2f1ee] text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-lg">military_tech</span>
                    </span>
                    <h5 className="font-headline-md text-sm font-bold text-deep-forest-text">Implantology Diplomate</h5>
                    <p className="text-secondary text-[11px] leading-relaxed">
                      Board-certified Fellow &amp; Diplomate of the ICOI. Expert in digital guided implant restorations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BEFORE-AFTER Smile Makeover Marquee Section (Above Testimonials, reduced gap) */}
      <section className="gsap-reveal py-12 md:py-16 radial-section-bg">
        <div className="w-full space-y-12">
          {/* Header Title */}
          <div className="text-center space-y-4 max-w-2xl mx-auto px-gutter">
            <span className="text-primary font-label-md tracking-wider uppercase text-sm font-semibold flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">auto_awesome</span> Transformation Cases
            </span>
            <h2 className="font-display-lg text-[36px] md:text-[50px] font-bold text-deep-forest-text leading-tight">
              Smile Transformations
            </h2>
            <p className="font-body-md text-body-md text-secondary">
              Review continuous clinical results from our smile cosmetic design and restorative implantology treatments.
            </p>
          </div>

          {/* Continuous Sliding Marquee */}
          <div className="relative w-full overflow-hidden py-8 border-y border-[#b2e5e0]/30 bg-[#d2f1ee]/15">
            <div className="animate-marquee flex gap-8">
              {marqueeCases.map((c, index) => (
                <div
                  key={index}
                  className="w-[320px] md:w-[400px] p-4 bg-white/90 backdrop-blur-sm border border-[#b2e5e0]/35 rounded-3xl shadow-sm flex flex-col gap-4 shrink-0 hover:border-[#1f656c] transition-colors duration-300"
                >
                  <div className="relative rounded-2xl overflow-hidden aspect-[16/10]">
                    <Image
                      src={c.image}
                      alt={`${c.title} transformation`}
                      fill
                      sizes="(max-width: 768px) 320px, 400px"
                      className="object-cover"
                    />
                    {/* Staged text tags on split */}
                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                      {c.beforeText}
                    </div>
                    <div className="absolute bottom-3 right-3 bg-[#1f656c]/85 backdrop-blur-sm text-white px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">
                      {c.afterText}
                    </div>
                  </div>
                  <div className="space-y-1 px-1 text-left">
                    <div className="flex justify-between items-center">
                      <h4 className="font-headline-md text-sm font-bold text-deep-forest-text">{c.title}</h4>
                      <span className="text-[10px] text-primary font-semibold bg-[#d2f1ee] px-2 py-0.5 rounded-full">
                        {c.duration}
                      </span>
                    </div>
                    <p className="text-secondary text-xs leading-relaxed">{c.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS (Horizontal Marquee) (Below Before/After, reduced gap) */}
      <section className="gsap-reveal py-12 md:py-16 radial-section-bg">
        <div className="max-w-[1200px] mx-auto space-y-12">
          {/* Header Title */}
          <div className="text-center space-y-4 max-w-2xl mx-auto px-gutter">
            <span className="text-primary font-label-md tracking-wider uppercase text-sm font-semibold flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">forum</span> Smile Stories
            </span>
            <h2 className="font-display-lg text-[36px] md:text-[50px] font-bold text-deep-forest-text leading-tight">
              Patient Satisfaction &amp; Results
            </h2>
            <p className="font-body-md text-body-md text-secondary">
              Discover why hundreds of families trust Dr. Elena Vance to craft their confident smiles.
            </p>
          </div>

          {/* Testimonial Cards Sliding Continuously (Infinite Horizontal Marquee) */}
          <div className="relative w-full overflow-hidden py-6 border-y border-[#b2e5e0]/30 bg-[#d2f1ee]/15">
            <div className="animate-marquee flex gap-6">
              {marqueeItems.map((test, index) => (
                <div
                  key={index}
                  className="w-[320px] md:w-[360px] p-6 bg-white/90 backdrop-blur-sm border border-outline-variant/30 rounded-2xl shadow-sm flex flex-col justify-between shrink-0 hover:border-[#1f656c] transition-colors duration-300 text-left"
                >
                  <div className="space-y-4">
                    {/* Stars */}
                    <div className="flex gap-1 text-primary">
                      {Array.from({ length: test.rating }).map((_, i) => (
                        <span key={i} className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
                          star
                        </span>
                      ))}
                    </div>
                    <p className="text-deep-forest-text text-sm leading-relaxed italic">
                      "{test.text}"
                    </p>
                  </div>
                  <div className="pt-4 border-t border-outline-variant/20 flex justify-between items-center mt-6">
                    <div>
                      <h4 className="font-label-md text-sm text-deep-forest-text font-bold">{test.name}</h4>
                      <p className="text-xs text-secondary">{test.role}</p>
                    </div>
                    <span className="material-symbols-outlined text-primary/30 text-3xl">format_quote</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA SECTION (Mockup Matching: Full Width, Team background + Left glow overlay + White pill button ↗) */}
      <section className="gsap-reveal relative overflow-hidden py-20 md:py-28 px-gutter text-center shadow-2xl w-full rounded-t-2xl md:rounded-t-[2.5rem]">
        {/* Background image of clinic team */}
        <Image
          src="/about_team_banner.png"
          alt="Dental clinic team group portrait background"
          fill
          sizes="100vw"
          className="object-cover z-0 animate-in fade-in duration-500"
        />
        {/* Dark Overlay Filter */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#011f23]/95 via-[#011f23]/85 to-[#011f23]/95 z-10" />
        {/* Left Teal glow overlay matching the photo */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#58c7bf]/20 rounded-full blur-[100px] -translate-x-1/4 -translate-y-1/4 z-15 pointer-events-none" />

        {/* Content */}
        <div className="relative z-20 max-w-3xl mx-auto space-y-6 flex flex-col items-center justify-center">
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-black/45 border border-white/20 rounded-full text-white text-xs font-semibold uppercase tracking-wider">
            <span className="material-symbols-outlined text-xs text-[#58c7bf]">flare</span> Get In Touch
          </div>

          {/* Heading */}
          <h2 className="font-display-lg text-[36px] md:text-[56px] font-bold leading-tight text-white max-w-2xl mx-auto">
            Let's Talk Teeth, We're{" "}
            <span className="text-[#58c7bf] block sm:inline">Just a Smile Away</span>
          </h2>

          {/* Description */}
          <p className="text-white/80 max-w-xl mx-auto font-body-lg text-sm md:text-base leading-relaxed">
            Your health journey starts with one simple step, we're here to guide you.
          </p>

          {/* Button */}
          <div className="pt-2">
            <Link href="/appointment">
              <button className="bg-white hover:bg-white/95 text-deep-forest-text px-8 py-3.5 rounded-full font-bold flex items-center justify-center gap-4 hover:scale-102 active:scale-98 transition-all shadow-lg cursor-pointer">
                Get Started
                <span className="w-8 h-8 rounded-full bg-deep-forest-text text-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-[16px] font-bold">north_east</span>
                </span>
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
