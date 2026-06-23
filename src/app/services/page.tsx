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

interface ServiceItem {
  id: string;
  category: string;
  title: string;
  duration: string;
  icon: string;
  desc: string;
  image?: string;
  isLarge?: boolean;
  isHighlight?: boolean;
}

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeTechTab, setActiveTechTab] = useState("ct");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  useGSAP(() => {
    // Entrance animations
    const tl = gsap.timeline();
    tl.from(".hero-anim-title", { y: 40, opacity: 0, duration: 0.8, ease: "power3.out" })
      .from(".hero-anim-text", { y: 20, opacity: 0, duration: 0.6, ease: "power2.out" }, "-=0.5")
      .from(".hero-anim-btn", { scale: 0.9, opacity: 0, duration: 0.5, ease: "back.out(1.7)" }, "-=0.4");

    // Scroll Trigger Reveals
    const reveals = gsap.utils.toArray(".gsap-reveal");
    reveals.forEach((sec: any) => {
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
  }, { scope: containerRef });

  // Re-animate filtered cards when category changes
  useGSAP(() => {
    gsap.killTweensOf(".service-card-anim");
    gsap.fromTo(
      ".service-card-anim",
      { opacity: 0, scale: 0.95, y: 20 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.08,
        ease: "power2.out",
      }
    );
  }, { dependencies: [activeCategory], scope: containerRef });

  const servicesData: ServiceItem[] = [
    {
      id: "checkup",
      category: "preventative",
      title: "Routine Cleanings",
      duration: "60 min",
      icon: "clean_hands",
      desc: "Foundational oral health starts with professional hygiene sessions. Our clinical team utilizes ultrasonic technology to remove plaque and tartar with precision and minimal discomfort.",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDOco27vaCENzV32kDqEWBBq_mQpNDKPaT1mVptxr0v6GtZ1S970Sfv9sJTllgwqu7iN2eojAZsWNjYZIEdbVn3JK0ucGRpHSYKbt_Kq0BSn2I6VmNoIhzKuhhLZJZgo9HmQtR3aftmK4lgBdJ4fIPggVy_BsFOxFeUkmCv-XUx6zzP0aLOtQ5AIilqmq_WuliYQNJXshqhyKBpT6XzHm4CP2JlSQSzeMru5p_rvghjqR6jCBhV5E5KgNWuVIbVVYyzbSx7Vij8mk0",
      isLarge: true,
    },
    {
      id: "whitening",
      category: "cosmetic",
      title: "Teeth Whitening",
      duration: "90 min",
      icon: "brightness_high",
      desc: "Professional-grade whitening treatments that achieve up to eight shades of brightness in a single visit using pH-balanced whitening gels.",
    },
    {
      id: "implants",
      category: "restorative",
      title: "Dental Implants",
      duration: "Varies",
      icon: "medical_services",
      desc: "Permanent tooth replacement solutions using biocompatible titanium implants that mimic natural root structure and preserve jawbone integrity.",
    },
    {
      id: "emergency",
      category: "emergency",
      title: "Emergency Care",
      duration: "45 min",
      icon: "e911_emergency",
      desc: "Acute pain or dental trauma requires immediate intervention. We offer same-day appointments for urgent clinical needs to provide rapid relief.",
      isHighlight: true,
    },
    {
      id: "cosmetic",
      category: "cosmetic",
      title: "Cosmetic Dentistry",
      duration: "Varies",
      icon: "face",
      desc: "From porcelain veneers to full smile makeovers, we blend clinical precision with aesthetic artistry for life-changing results.",
    },
  ];

  const techTabs = {
    ct: {
      title: "3D Cone Beam CT Scanning",
      tagline: "Ultra-High Definition Radiography",
      desc: "Provides high-resolution 3D radiographic images of dental structures, soft tissues, nerve paths, and bone in a single scan. Essential for precise implant mapping and complex oral diagnostics.",
      benefit: "90% less radiation exposure than conventional medical CT scanners and takes less than 15 seconds.",
      icon: "center_focus_strong",
    },
    scanner: {
      title: "Intraoral Digital Scanners",
      tagline: "Mess-Free Digital Impressions",
      desc: "Say goodbye to uncomfortable dental putty. Our handheld scanner captures highly detailed, 3D digital impressions of your teeth in minutes, generating perfect virtual models instantly.",
      benefit: "Faster diagnostics, flawless crown/bridge fitment, and a comfortable, gag-free patient experience.",
      icon: "scanner",
    },
    laser: {
      title: "Laser Soft-Tissue Therapy",
      tagline: "Painless Precise Treatments",
      desc: "Utilizes highly targeted light energy to treat gum tissue, contour smiles, and prepare cavities. It sterilizes the area instantly and stimulates accelerated cell regeneration.",
      benefit: "Virtually bloodless and pain-free, requires little to no anesthesia, and slashes healing times.",
      icon: "waves",
    },
  };

  const faqData = [
    {
      q: "Do you accept dental insurance?",
      a: "Yes, we accept most major PPO dental insurance plans. Our team will handle all claims processing and coordinate with your provider directly to help maximize your coverage benefits.",
    },
    {
      q: "How often should I visit for a cleaning?",
      a: "For most patients, we recommend routine cleanings and professional examinations every six months. Patients with active gum therapy programs or specific medical conditions may benefit from quarterly visits.",
    },
    {
      q: "What qualifies as a dental emergency?",
      a: "Severe persistent tooth pain, knocked-out (avulsed) teeth, active swelling of gums or face, and physical cracks/breaks due to trauma are all urgent matters. Contact us immediately for same-day priority care.",
    },
    {
      q: "Are cosmetic procedures covered by insurance?",
      a: "Generally, elective cosmetic procedures like teeth whitening, veneers, or bonding are not covered by standard dental insurance. However, structural restorations like crowns or implants may receive partial coverage. We offer flexible payment plans for self-pay treatments.",
    },
  ];

  // Filtering logic
  const filteredServices = servicesData.filter((srv) => {
    if (activeCategory === "all") return true;
    return srv.category === activeCategory;
  });

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  return (
    <div ref={containerRef}>
      {/* Centered Hero Section with Teal-to-White Gradient */}
      <section className="relative w-full pt-32 pb-20 md:pt-48 md:pb-28 px-gutter overflow-hidden bg-gradient-to-b from-[#2B7A84] via-[#8EBFC4] to-white">
        <div className="max-w-[1200px] mx-auto text-center relative z-10 space-y-6 md:space-y-8">
  
          <h1 className="hero-anim-title font-display-lg text-[32px] sm:text-[44px] md:text-[60px] font-bold text-deep-forest-text leading-[1.1] max-w-4xl mx-auto">
            Comprehensive Dental Care, Tailored to You
          </h1>
          <p className="hero-anim-text font-body-lg text-body-lg text-secondary max-w-2xl mx-auto leading-relaxed">
            From routine checkups to advanced treatments, we provide personalized dental services designed to keep your smile healthy and confident.
          </p>
          <div className="hero-anim-btn pt-2">
            <Link href="/appointment">
              <button className="bg-[#011F23] hover:bg-[#073035] text-white px-8 py-4 rounded-full font-bold flex items-center gap-3 mx-auto hover:scale-102 active:scale-98 transition-all duration-200 shadow-md cursor-pointer">
                Book An Appointment
                <span className="w-6 h-6 rounded-full bg-white text-[#011F23] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[14px] font-bold">north_east</span>
                </span>
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid Section with Interactive Categories */}
      <section className="gsap-reveal py-16 md:py-24 px-gutter radial-section-bg">
        <div className="max-w-[1200px] mx-auto">
          {/* Header Description */}
          <div className="text-center mb-12 max-w-2xl mx-auto space-y-4">
            <h2 className="font-headline-lg text-headline-lg text-deep-forest-text">Our Specialized Services</h2>
            <p className="font-body-md text-body-md text-secondary">
              Explore our range of restorative, cosmetic, and preventative dental solutions designed for lasting clinical results.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap justify-center gap-2 mb-16 max-w-3xl mx-auto border-b border-outline-variant/30 pb-4">
            {["all", "preventative", "cosmetic", "restorative", "emergency"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full font-label-md text-label-md text-sm capitalize transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-primary text-on-primary font-bold shadow-sm"
                    : "text-secondary hover:text-primary hover:bg-clinical-blue-subtle"
                }`}
              >
                {cat === "all" ? "All Services" : cat}
              </button>
            ))}
          </div>

          {/* Bento-inspired Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter transition-all duration-300">
            {filteredServices.map((srv) => {
              if (srv.isLarge) {
                return (
                  <div
                    key={srv.id}
                    className="service-card-anim lg:col-span-2 group relative overflow-hidden rounded-[1.5rem] border border-outline-variant/50 bg-white/60 backdrop-blur-sm shadow-sm hover:shadow-md transition-shadow duration-300"
                  >
                    <div className="flex flex-col md:flex-row h-full">
                      <div className="w-full md:w-1/2 p-8 flex flex-col justify-between">
                        <div className="space-y-6">
                          <div className="w-12 h-12 rounded-xl bg-clinical-blue-subtle text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                            <span className="material-symbols-outlined text-2xl">{srv.icon}</span>
                          </div>
                          <h3 className="font-headline-md text-headline-md text-deep-forest-text">
                            {srv.title}
                          </h3>
                          <p className="font-body-md text-body-md text-secondary leading-relaxed">
                            {srv.desc}
                          </p>
                        </div>
                        <div className="pt-8">
                          <Link
                            className="inline-flex items-center gap-2 text-primary font-bold font-label-md group-hover:gap-3 transition-all duration-200"
                            href="/appointment"
                          >
                            Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
                          </Link>
                        </div>
                      </div>
                      <div className="w-full md:w-1/2 min-h-[250px] relative overflow-hidden">
                        <Image
                          src={srv.image || ""}
                          alt={`${srv.title} service visual`}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={srv.id}
                  className={`service-card-anim group p-8 rounded-[1.5rem] border shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between ${
                    srv.isHighlight
                      ? "border-primary/30 bg-primary/[0.05] backdrop-blur-sm"
                      : "border-outline-variant/50 bg-white/60 backdrop-blur-sm"
                  }`}
                >
                  <div className="space-y-6">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                        srv.isHighlight
                          ? "bg-primary text-white"
                          : "bg-clinical-blue-subtle text-primary group-hover:bg-primary group-hover:text-white"
                      }`}
                    >
                      <span className="material-symbols-outlined text-2xl">{srv.icon}</span>
                    </div>
                    <h3 className={`font-headline-md text-headline-md ${srv.isHighlight ? "text-primary" : "text-deep-forest-text"}`}>
                      {srv.title}
                    </h3>
                    <p className="font-body-md text-body-md text-secondary leading-relaxed">{srv.desc}</p>
                  </div>
                  <div className="pt-8">
                    <Link
                      className={`inline-flex items-center gap-2 font-label-md group-hover:gap-3 transition-all duration-200 ${
                        srv.isHighlight ? "text-primary font-bold" : "text-primary"
                      }`}
                      href="/appointment"
                    >
                      {srv.isHighlight ? "Immediate Support" : "Learn More"}{" "}
                      <span className="material-symbols-outlined text-sm">
                        {srv.isHighlight ? "emergency_share" : "arrow_forward"}
                      </span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modern Tabbed Technology Section */}
      <section className="gsap-reveal w-full py-16 md:py-24 radial-section-bg px-gutter">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Visual Illustration */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-[4/3] shadow-lg group w-full max-w-[450px] lg:max-w-none mx-auto">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmhxjt5-cy2cVap_YcecmBCbTJZupVD3tfM_KlP_0-BZt7dX3E_2t0f6ojZj3pCFOxFhSUjSPIqAPHyWrvVcgbLeyFNlM7KPQCdkwiBxoLh8_eW8NotAkqba2u-Ik-Wzx3oxRIpBm3W7kX4OWsMw1MLWOyKmlbsllIBqc8GghWz0r9mbgDH9270uDuD7-ASWa1ypz8vZkaPS00Q6wWoQpcU4Z8n_WIqr4jP6iBFjnxRD6YfSJ9xpewT15VEnB-5hapdA6c62BSkDk"
              alt="Panoramic digital diagnostics screen visualization"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover group-hover:scale-103 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent z-10"></div>
            <div className="absolute bottom-6 left-6 p-4 glass-effect rounded-xl max-w-sm z-20">
              <p className="text-primary font-bold font-label-md">Next-Gen Digital Imaging</p>
              <p className="text-secondary text-xs mt-1">High fidelity diagnostics for precise care plans.</p>
            </div>
          </div>

          {/* Right Interactive Information */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="text-primary font-label-md tracking-wider uppercase text-sm font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined">clinical_notes</span> Clinical Innovation
              </span>
              <h2 className="font-headline-lg text-headline-lg text-deep-forest-text">
                Driven by Advanced Technology
              </h2>
              <p className="font-body-md text-body-md text-secondary leading-relaxed">
                We invest in diagnostic tools that ensure accurate assessments and minimally invasive treatments. Select a technology below to learn about its impact:
              </p>
            </div>

            {/* Tech Tabs Buttons */}
            <div className="flex flex-wrap md:flex-nowrap gap-2 border-b border-outline-variant/30 pb-2">
              {(Object.keys(techTabs) as Array<keyof typeof techTabs>).map((tabKey) => (
                <button
                  key={tabKey}
                  onClick={() => setActiveTechTab(tabKey)}
                  className={`pb-3 px-4 font-label-md text-label-md text-sm transition-all cursor-pointer relative ${
                    activeTechTab === tabKey
                      ? "text-primary font-bold"
                      : "text-secondary hover:text-primary"
                  }`}
                >
                  {tabKey === "ct" ? "3D CT Scan" : tabKey === "scanner" ? "Intraoral Scanner" : "Laser Therapy"}
                  {activeTechTab === tabKey && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary rounded-full" />
                  )}
                </button>
              ))}
            </div>

            {/* Selected Tech Tab Content */}
            <div className="space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-3xl">
                  {techTabs[activeTechTab as keyof typeof techTabs].icon}
                </span>
                <div>
                  <h3 className="font-headline-md text-lg text-deep-forest-text font-bold">
                    {techTabs[activeTechTab as keyof typeof techTabs].title}
                  </h3>
                  <p className="text-primary text-xs font-medium">
                    {techTabs[activeTechTab as keyof typeof techTabs].tagline}
                  </p>
                </div>
              </div>

              <p className="text-secondary text-sm leading-relaxed">
                {techTabs[activeTechTab as keyof typeof techTabs].desc}
              </p>

              <div className="bg-clinical-blue-subtle p-4 rounded-xl border border-primary/10">
                <span className="text-primary font-bold text-xs uppercase tracking-wider block mb-1">
                  Primary Benefit
                </span>
                <p className="text-deep-forest-text text-sm font-medium">
                  {techTabs[activeTechTab as keyof typeof techTabs].benefit}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accordion FAQ Section */}
      <section className="gsap-reveal py-16 md:py-24 px-gutter radial-section-bg">
        <div className="max-w-[800px] w-full mx-auto space-y-12">
          {/* Header Title */}
          <div className="text-center space-y-4">
            <h2 className="font-headline-lg text-headline-lg text-deep-forest-text">Frequently Asked Questions</h2>
            <p className="font-body-md text-body-md text-secondary">
              Find answers to commonly asked questions regarding our treatments, scheduling, and billing support.
            </p>
          </div>

          <div className="space-y-4">
            {faqData.map((faq, idx) => {
              const isExpanded = expandedFaq === idx;
              return (
                <div
                  key={idx}
                  className="border border-outline-variant/40 rounded-2xl overflow-hidden transition-all duration-300 bg-white/60 backdrop-blur-sm hover:border-primary/45"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex justify-between items-center p-6 text-left font-headline-md text-base text-deep-forest-text font-semibold hover:text-primary transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <span
                      className={`material-symbols-outlined text-primary transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    >
                      keyboard_arrow_down
                    </span>
                  </button>
                  <div
                    className={`transition-all duration-300 ease-in-out ${
                      isExpanded ? "max-h-[200px] border-t border-outline-variant/30" : "max-h-0"
                    } overflow-hidden`}
                  >
                    <div className="p-6 text-secondary text-sm leading-relaxed bg-clinical-blue-subtle/30">
                      {faq.a}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Conversion Box (Mockup Matching: Full Width, Team background + Left glow overlay + White pill button ↗) */}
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
