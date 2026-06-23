"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);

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
      .from(".hero-anim-stat", {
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

  return (
    <div ref={containerRef}>
      {/* 1. HERO SECTION (Gradient Background + Stats) */}
      <section className="relative w-full pt-32 pb-16 md:pt-48 md:pb-20 px-gutter overflow-hidden bg-gradient-to-b from-[#2B7A84] via-[#8EBFC4] to-white">
        <div className="max-w-[1200px] mx-auto relative z-10 space-y-12">
          {/* Top Grid: Content & Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <h1 className="hero-anim-title font-display-lg text-[32px] sm:text-[44px] md:text-[60px] font-bold text-deep-forest-text leading-[1.1]">
                Trusted Dental Experts, Decades of Care
              </h1>
              <p className="hero-anim-text font-body-lg text-body-lg text-secondary max-w-xl leading-relaxed">
                At demo, we combine compassion, innovation, and expertise to provide care you can trust. Your smile is our mission, and your comfort is our priority.
              </p>
              <div className="hero-anim-btn pt-2">
                <Link href="/appointment">
                  <button className="bg-[#011F23] hover:bg-[#073035] text-white px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:scale-102 active:scale-98 transition-all duration-200 shadow-md cursor-pointer">
                    Book An Appointment
                    <span className="w-6 h-6 rounded-full bg-white text-[#011F23] flex items-center justify-center">
                      <span className="material-symbols-outlined text-[14px] font-bold">north_east</span>
                    </span>
                  </button>
                </Link>
              </div>
            </div>

            {/* Right Stats */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-8 justify-center lg:items-start lg:pl-16">
              <div className="hero-anim-stat space-y-2">
                <h3 className="font-display-lg text-[44px] md:text-[56px] font-bold text-primary leading-none">
                  25+
                </h3>
                <p className="font-label-md text-label-md text-secondary font-semibold">
                  Years of Dental Excellence
                </p>
              </div>
              <div className="hero-anim-stat space-y-2">
                <h3 className="font-display-lg text-[44px] md:text-[56px] font-bold text-primary leading-none">
                  10k+
                </h3>
                <p className="font-label-md text-label-md text-secondary font-semibold">
                  Smiles Transformed
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. "OUR STORY" SECTION (Collage) */}
      <section className="gsap-reveal py-16 md:py-24 px-gutter radial-section-bg">
        <div className="max-w-[1200px] mx-auto text-center space-y-12">
          {/* Badge & Typography */}
          <div className="space-y-6 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-clinical-blue-subtle text-primary border border-outline-variant/30 rounded-full font-label-md text-xs font-semibold uppercase">
              <span className="material-symbols-outlined text-[14px]">star</span> Our Story
            </div>
            <h2 className="font-display-lg text-[36px] md:text-[50px] font-bold text-deep-forest-text leading-tight">
              A Journey of Trusted Dental Care, Built on{" "}
              <span className="text-primary">Compassion and Innovation</span>, For more than two decades
            </h2>
            <p className="font-body-md text-body-md text-secondary max-w-xl mx-auto leading-relaxed">
              demo has been dedicated to improving lives through healthier smiles. From our humble beginnings to becoming a trusted name in dental care.
            </p>
          </div>

          {/* Staggered Image Collage */}
          <div className="flex flex-wrap justify-center items-center gap-4 pt-16 pb-8">
            {/* Photo 1: X-ray */}
            <div className="relative w-[170px] h-[220px] shrink-0 rounded-2xl overflow-hidden shadow-sm md:-translate-y-6 hover:scale-105 transition-transform duration-300">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmhxjt5-cy2cVap_YcecmBCbTJZupVD3tfM_KlP_0-BZt7dX3E_2t0f6ojZj3pCFOxFhSUjSPIqAPHyWrvVcgbLeyFNlM7KPQCdkwiBxoLh8_eW8NotAkqba2u-Ik-Wzx3oxRIpBm3W7kX4OWsMw1MLWOyKmlbsllIBqc8GghWz0r9mbgDH9270uDuD7-ASWa1ypz8vZkaPS00Q6wWoQpcU4Z8n_WIqr4jP6iBFjnxRD6YfSJ9xpewT15VEnB-5hapdA6c62BSkDk"
                alt="Clinic diagnostics"
                fill
                sizes="170px"
                className="object-cover"
              />
            </div>
            {/* Photo 2: Team Standing */}
            <div className="relative w-[170px] h-[220px] shrink-0 rounded-2xl overflow-hidden shadow-sm md:translate-y-4 hover:scale-105 transition-transform duration-300">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhaXbx5BKsIxQeN48_NTgrKonBZF-L7RwmgthT70o_EmPlHO6ERVE899kgB7i3XlDkWAWrGKbLkzUlpV4MPLR61im0XPhXdx69Enyxcz_Traqixq2rxpgkF1FHNrTp3duGrxuTCWbm08liJxG8dZLP0NX0WfUeaXtlggh7pIGBeKGKHbexVj4JXMwRZjJ61bZq9pr4xV-8HFcHY-y0xqD4VvdHrh5vJTTkScQHSgIXTB04KpHdzdCrqGoWMgzxuvWXnJaPtbRnnwI"
                alt="Dental clinicians group portrait"
                fill
                sizes="170px"
                className="object-cover"
              />
            </div>
            {/* Photo 3: Dental Chair (Center Large) */}
            <div className="relative w-[260px] h-[260px] shrink-0 rounded-2xl overflow-hidden shadow-md md:translate-y-8 border-4 border-white z-10 hover:scale-105 transition-transform duration-300">
              <Image
                src="/hero_modern_clinic.png"
                alt="Teal modern dental chair therapy room"
                fill
                sizes="260px"
                className="object-cover"
              />
            </div>
            {/* Photo 4: Patient Treatment */}
            <div className="relative w-[170px] h-[220px] shrink-0 rounded-2xl overflow-hidden shadow-sm md:translate-y-4 hover:scale-105 transition-transform duration-300">
              <Image
                src="/hero_dentist_treatment.png"
                alt="Dentist treating patient"
                fill
                sizes="170px"
                className="object-cover"
              />
            </div>
            {/* Photo 5: Reception Lobby */}
            <div className="relative w-[170px] h-[220px] shrink-0 rounded-2xl overflow-hidden shadow-sm md:-translate-y-6 hover:scale-105 transition-transform duration-300">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCK1cIzqAbyPDfGAlnGgxQ3KUjX5X85pBOO1tEJoZ_SwHwok5U6gfVAM0BOSZzRFeSrwJ_xJm5KUP-1GuCbzbuQhXJjNEqo_S8rWz17S08iyANbk3icD23HQdHMVXGVLUbdmQXLw6jl4xsVh9jDWWx7Q7qYcGI9UpigzevDySrt6LiqiXslytr7BgUAE9xTmHvrZW-AbBEhMdlzTAxg0wkcJ7FgMjcuR_dqpYJ0HPSKLlV0MHE_oiYpmfPQ43pyPeU6VKdyRN--urY"
                alt="Serene lobby counter check-in"
                fill
                sizes="170px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. DOCTOR PROFILE & CLINIC FOUNDATION STORY (Soft Teal/Gray Background) */}
      <section className="gsap-reveal py-16 md:py-24 px-gutter radial-section-bg">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Image, Socials, and Address Card */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
            <div className="relative rounded-[2rem] overflow-hidden shadow-lg aspect-[4/5] border-4 border-white w-full max-w-[350px] lg:max-w-none mx-auto">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCOrJ8VV-codjLnhXyJUnWeHJaMbXrIb4XxwiyN0dyuBVt-2gmpW9J25J0N_c9h_4pNXvUPiMGfluOlllhFVsRXJ9gDrB9ImXNj-0VqFO0Fk0byJ6An6-VMlK151F9TbpHN0tIWE1Fqa4-OuuK9XoOt5zVV-ZfdLJScFICkpIM6rbm0k9FPxLLKbvawm0v7RiWPX3ugh6ZWvw-trLqZFbfVHB_vNFBpAee7DCNoxaJutUsZcxfF3c4-f6O4h_7CYjdjtcSVW7yGQc"
                alt="Dr. Elena Vance portrait"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-6 py-2 border-y border-outline-variant/30">
              <a href="#" className="text-secondary hover:text-primary transition-colors flex items-center gap-1.5 text-sm font-semibold" aria-label="LinkedIn">
                <span className="material-symbols-outlined text-lg">share</span> LinkedIn
              </a>
              <a href="#" className="text-secondary hover:text-primary transition-colors flex items-center gap-1.5 text-sm font-semibold" aria-label="Twitter">
                <span className="material-symbols-outlined text-lg">public</span> Twitter/X
              </a>
              <a href="#" className="text-secondary hover:text-primary transition-colors flex items-center gap-1.5 text-sm font-semibold" aria-label="Instagram">
                <span className="material-symbols-outlined text-lg">photo_camera</span> Instagram
              </a>
            </div>

            {/* Clinic Details Card */}
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-outline-variant/30 shadow-sm space-y-4">
              <h3 className="font-headline-md text-base text-deep-forest-text font-bold uppercase tracking-wider">
                Clinic Location &amp; Contact
              </h3>
              <div className="space-y-3 text-sm text-secondary">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">location_on</span>
                  <div>
                    <p className="font-semibold text-deep-forest-text">demo</p>
                    <p>123 Serenity Way, Medical District, Suite 400</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">call</span>
                  <p className="font-semibold text-deep-forest-text">(555) 234-5678</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-xl">person</span>
                  <p className="font-semibold text-deep-forest-text">Dr. Elena Vance (Lead Prosthodontist)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Explanation, Foundations, Qualifications, and Awards */}
          <div className="lg:col-span-7 space-y-10 text-left">
            {/* Detailed Explanation */}
            <div className="space-y-4">
              <span className="text-primary font-label-md tracking-wider uppercase text-sm font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined">badge</span> Doctor Profile
              </span>
              <h2 className="font-display-lg text-[36px] md:text-[50px] font-bold text-deep-forest-text">
                Dr. Elena Vance
              </h2>
              <p className="font-body-lg text-body-lg text-secondary leading-relaxed">
                Dr. Elena Vance is a board-certified Prosthodontist who specializes in advanced oral reconstruction and cosmetic implantology. With a career spanning over 15 years in private clinical surgery, she is a leading advocate for integrating holistic patient hospitality with state-of-the-art dental diagnostics.
              </p>
            </div>

            {/* Founding Story */}
            <div className="space-y-4 border-t border-outline-variant/30 pt-8">
              <h3 className="font-headline-md text-[22px] font-bold text-deep-forest-text">
                How demo Was Founded
              </h3>
              <p className="font-body-md text-body-md text-secondary leading-relaxed">
                demo was founded in 2009 by Dr. Vance to address a common clinical gap: dental anxiety. Having observed patients postpone critical procedures due to stress, she envisioned a practice that removes administrative and clinical tension. By introducing calming aromatherapy, noise-canceling headphones, and a patient-first ethics model, she transformed a traditional clinic into a modern dental sanctuary.
              </p>
            </div>

            {/* Qualifications */}
            <div className="space-y-4 border-t border-outline-variant/30 pt-8">
              <h3 className="font-headline-md text-[22px] font-bold text-deep-forest-text">
                Qualifications &amp; Board Credentials
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 font-body-md text-secondary">
                  <span className="material-symbols-outlined text-primary mt-1">school</span>
                  <div>
                    <p className="font-bold text-deep-forest-text">Doctor of Dental Surgery (DDS)</p>
                    <p className="text-xs">Harvard School of Dental Medicine</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 font-body-md text-secondary">
                  <span className="material-symbols-outlined text-primary mt-1">workspace_premium</span>
                  <div>
                    <p className="font-bold text-deep-forest-text">Master of Science in Prosthodontics</p>
                    <p className="text-xs">Columbia University</p>
                  </div>
                </li>
                <li className="flex items-start gap-3 font-body-md text-secondary">
                  <span className="material-symbols-outlined text-primary mt-1">verified_user</span>
                  <div>
                    <p className="font-bold text-deep-forest-text">Diplomate Credential</p>
                    <p className="text-xs">International Congress of Oral Implantologists (ICOI)</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Awards */}
            <div className="space-y-4 border-t border-outline-variant/30 pt-8">
              <h3 className="font-headline-md text-[22px] font-bold text-deep-forest-text">
                Professional Awards &amp; Honors
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 font-body-md text-secondary">
                  <span className="material-symbols-outlined text-primary text-xl">emoji_events</span>
                  Top Cosmetic Dentist of the Year (2023) — Dental Excellence Council
                </li>
                <li className="flex items-center gap-3 font-body-md text-secondary">
                  <span className="material-symbols-outlined text-primary text-xl">clinical_notes</span>
                  Clinical Innovation Award (2021) — National Association of Prosthodontists
                </li>
                <li className="flex items-center gap-3 font-body-md text-secondary">
                  <span className="material-symbols-outlined text-primary text-xl">volunteer_activism</span>
                  Leadership in Healthcare Ethics Award (2020) — Global Wellness Institute
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. "OUR SUCCESS NUMBER" SECTION (Bento) */}
      <section className="gsap-reveal py-16 md:py-24 px-gutter radial-section-bg">
        <div className="max-w-[1200px] mx-auto space-y-16">
          {/* Badge & Header */}
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-clinical-blue-subtle text-primary border border-outline-variant/30 rounded-full font-label-md text-xs font-semibold uppercase">
              <span className="material-symbols-outlined text-[14px]">insights</span> Our Success Number
            </div>
            <h2 className="font-display-lg text-[36px] md:text-[50px] font-bold text-deep-forest-text leading-tight">
              Quick facts that highlight our journey, trust, and{" "}
              <span className="text-primary">community impact</span>
            </h2>
          </div>

          {/* Bento Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter items-stretch">
            {/* Column 1: Child treatment vertical card */}
            <div className="relative rounded-[2rem] overflow-hidden shadow-sm min-h-[320px] md:min-h-full flex flex-col justify-end group hover:shadow-md transition-shadow duration-300">
              <Image
                src="/success_child_dentist.png"
                alt="Child receiving gentle dental checkup from pediatrician"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-103 transition-transform duration-500 z-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent z-10" />
              <div className="p-8 relative z-20 text-white mt-auto">
                <h3 className="font-display-lg text-[32px] md:text-[40px] font-bold leading-none mb-2">
                  50K+
                </h3>
                <p className="font-headline-md text-lg font-bold">Patient Visits</p>
                <p className="text-white/80 text-xs mt-2 leading-relaxed">
                  Delivering top-standard gentle care to families and children in our community.
                </p>
              </div>
            </div>

            {/* Column 2: Center horizontal stacked cards */}
            <div className="flex flex-col gap-6 justify-between">
              {/* Stack Card 1: Community Programs */}
              <div className="bg-[#011F23] text-white p-8 rounded-[2rem] border border-primary/10 shadow-sm flex flex-col justify-between flex-1 group hover:translate-y-[-4px] transition-all duration-300">
                <div className="space-y-4">
                  <span className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center">
                    <span className="material-symbols-outlined text-xl">volunteer_activism</span>
                  </span>
                  <h3 className="font-headline-md text-[22px] font-bold">15+ Community Programs</h3>
                  <p className="text-white/80 text-sm leading-relaxed">
                    Actively giving back through regular dental health camps and schools awareness drives.
                  </p>
                </div>
              </div>
              {/* Stack Card 2: Specialists */}
              <div className="bg-white/60 backdrop-blur-sm text-[#011F23] p-8 rounded-[2rem] border border-outline-variant/30 shadow-sm flex flex-col justify-between flex-1 group hover:translate-y-[-4px] transition-all duration-300">
                <div className="space-y-4">
                  <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-xl">medical_services</span>
                  </span>
                  <h3 className="font-headline-md text-[22px] font-bold">12 Specialists on Board</h3>
                  <p className="text-[#011F23]/80 text-sm leading-relaxed">
                    A multi-disciplinary clinical team ready to care for every restorative and cosmetic need.
                  </p>
                </div>
              </div>
            </div>

            {/* Column 3: Dentist work vertical card */}
            <div className="relative rounded-[2rem] overflow-hidden shadow-sm min-h-[320px] md:min-h-full flex flex-col justify-end group hover:shadow-md transition-shadow duration-300">
              <Image
                src="/success_dentist_work.png"
                alt="Prosthodontist dentist performing restoration procedure"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-103 transition-transform duration-500 z-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent z-10" />
              <div className="p-8 relative z-20 text-white mt-auto">
                <h3 className="font-display-lg text-[32px] md:text-[40px] font-bold leading-none mb-2">
                  4.9★
                </h3>
                <p className="font-headline-md text-lg font-bold">Google Rating</p>
                <p className="text-white/80 text-xs mt-2 leading-relaxed">
                  Consistently rated 5 stars for our comforting clinical serenity and patient service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION (Mockup Matching: Full Width, Team background + Left glow overlay + White pill button ↗) */}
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
