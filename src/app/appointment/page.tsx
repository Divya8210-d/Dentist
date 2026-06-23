"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export default function Appointment() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // Form state
  const [service, setService] = useState("checkup");
  const [selectedDay, setSelectedDay] = useState(2); // Mock select day in calendar
  const [selectedTime, setSelectedTime] = useState("10:30 AM");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [insurance, setInsurance] = useState("");
  const [reason, setReason] = useState("");
  const [terms, setTerms] = useState(false);

  // Error state
  const [errors, setErrors] = useState<Record<string, string>>({});

  useGSAP(
    () => {
      // 1. Initial entrance animations for layout panels
      const tl = gsap.timeline();
      tl.from(".appointment-form-panel", {
        opacity: 0,
        x: -40,
        duration: 0.8,
        ease: "power3.out",
      })
      .from(".appointment-sidebar-panel", {
        opacity: 0,
        x: 40,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.6");
    },
    { scope: containerRef }
  );

  useGSAP(
    () => {
      // 2. Animate step transitions
      gsap.fromTo(
        ".step-content-anim",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }
      );
    },
    { dependencies: [currentStep], scope: containerRef }
  );

  const servicesMap: Record<string, { title: string; duration: string; desc: string; icon: string }> = {
    checkup: {
      title: "General Checkup",
      duration: "60 min",
      desc: "Routine examination, professional cleaning, and preventative consultation.",
      icon: "health_and_safety",
    },
    cosmetic: {
      title: "Cosmetic Consultation",
      duration: "90 min",
      desc: "Aesthetic assessment for whitening, veneers, or orthodontic options.",
      icon: "flare",
    },
    emergency: {
      title: "Emergency Visit",
      duration: "45 min",
      desc: "Priority care for tooth pain, broken teeth, or acute discomfort.",
      icon: "emergency",
    },
    specialist: {
      title: "Specialist Referral",
      duration: "Varies",
      desc: "Follow-up appointment for periodontics, endodontics, or surgery.",
      icon: "medical_services",
    },
  };

  const timeSlots = ["09:00 AM", "10:30 AM", "11:15 AM", "02:00 PM", "03:45 PM", "04:30 PM"];

  // Simple validation for Step 3
  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!firstName.trim()) newErrors.firstName = "First name is required";
    if (!lastName.trim()) newErrors.lastName = "Last name is required";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) newErrors.email = "Valid email is required";
    if (!phone.trim()) newErrors.phone = "Phone number is required";
    if (!terms) newErrors.terms = "You must agree to the terms";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitted(true);
    window.scrollTo({ top: 150, behavior: "smooth" });
  };

  const handleNextStep = (step: number) => {
    setCurrentStep(step);
    window.scrollTo({ top: 150, behavior: "smooth" });
  };

  return (
    <div ref={containerRef}>
      <section className="pt-6 pb-section-gap-desktop radial-section-bg w-full px-gutter">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Main Area */}
          <div className="lg:col-span-8 appointment-form-panel">
            {submitted ? (
              /* Success Confirmation Card */
              <div className="bg-white/60 backdrop-blur-sm border border-outline-variant rounded-2xl p-8 md:p-12 text-center space-y-6 shadow-sm animate-in fade-in duration-500">
                <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                  <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                    check_circle
                  </span>
                </div>
                <h1 className="font-display-lg text-display-lg text-primary">Booking Confirmed!</h1>
                <p className="font-body-lg text-body-lg text-secondary max-w-xl mx-auto">
                  Thank you, <span className="font-semibold">{firstName}</span>. Your appointment has been secured successfully.
                </p>

                <div className="bg-clinical-blue-subtle border border-primary/10 rounded-xl p-6 text-left max-w-md mx-auto space-y-3">
                  <div className="flex justify-between border-b border-outline-variant/30 pb-2">
                    <span className="text-secondary text-sm">Service:</span>
                    <span className="text-on-surface font-semibold">{servicesMap[service]?.title}</span>
                  </div>
                  <div className="flex justify-between border-b border-outline-variant/30 pb-2">
                    <span className="text-secondary text-sm">Date:</span>
                    <span className="text-on-surface font-semibold">June {selectedDay}, 2026</span>
                  </div>
                  <div className="flex justify-between border-b border-outline-variant/30 pb-2">
                    <span className="text-secondary text-sm">Time:</span>
                    <span className="text-on-surface font-semibold">{selectedTime}</span>
                  </div>
                  <div className="flex justify-between pb-1">
                    <span className="text-secondary text-sm">Email Reference:</span>
                    <span className="text-on-surface font-semibold text-xs truncate max-w-[180px]">{email}</span>
                  </div>
                </div>

                <p className="text-secondary text-sm">
                  A confirmation email with calendar invites and clinical intake forms has been dispatched.
                </p>

                <div className="pt-4">
                  <Link href="/">
                    <button className="bg-primary text-on-primary px-8 py-3 rounded-lg font-bold hover:opacity-90 transition-all active:scale-95 cursor-pointer">
                      Return to Home
                    </button>
                  </Link>
                </div>
              </div>
            ) : (
              /* Appointment Form Content */
              <div>
                <div className="mb-12">
                  <h1 className="font-display-lg text-display-lg text-primary mb-4">Schedule Your Visit</h1>
                  <p className="font-body-lg text-body-lg text-secondary max-w-2xl">
                    Expert dental care in a serene, professional environment. Follow our simple three-step process to secure your time.
                  </p>
                </div>

                {/* Step Indicator */}
                <div className="flex items-center gap-4 mb-12 overflow-x-auto pb-4 md:pb-0">
                  {/* Step 1 Indicator */}
                  <div
                    className={`flex items-center gap-3 shrink-0 cursor-pointer ${currentStep < 1 ? "opacity-40" : ""}`}
                    onClick={() => currentStep > 1 && handleNextStep(1)}
                  >
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-label-md transition-all ${
                        currentStep === 1
                          ? "bg-primary text-on-primary"
                          : currentStep > 1
                          ? "bg-secondary text-on-primary"
                          : "bg-surface-container-high text-on-surface-variant"
                      }`}
                    >
                      {currentStep > 1 ? (
                        <span className="material-symbols-outlined text-[20px]">check</span>
                      ) : (
                        "1"
                      )}
                    </span>
                    <span
                      className={`font-label-md text-label-md ${
                        currentStep === 1 ? "step-active" : currentStep > 1 ? "text-secondary" : "step-inactive"
                      }`}
                    >
                      Select Service
                    </span>
                  </div>
                  <div className="w-12 h-px bg-outline-variant shrink-0"></div>

                  {/* Step 2 Indicator */}
                  <div
                    className={`flex items-center gap-3 shrink-0 ${
                      currentStep > 1 ? "cursor-pointer" : "pointer-events-none"
                    } ${currentStep < 2 ? "opacity-40" : ""}`}
                    onClick={() => currentStep > 2 && handleNextStep(2)}
                  >
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-label-md transition-all ${
                        currentStep === 2
                          ? "bg-primary text-on-primary"
                          : currentStep > 2
                          ? "bg-secondary text-on-primary"
                          : "bg-surface-container-high text-on-surface-variant"
                      }`}
                    >
                      {currentStep > 2 ? (
                        <span className="material-symbols-outlined text-[20px]">check</span>
                      ) : (
                        "2"
                      )}
                    </span>
                    <span
                      className={`font-label-md text-label-md ${
                        currentStep === 2 ? "step-active" : currentStep > 2 ? "text-secondary" : "step-inactive"
                      }`}
                    >
                      Date &amp; Time
                    </span>
                  </div>
                  <div className="w-12 h-px bg-outline-variant shrink-0"></div>

                  {/* Step 3 Indicator */}
                  <div className={`flex items-center gap-3 shrink-0 ${currentStep < 3 ? "opacity-40" : ""}`}>
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-label-md transition-all ${
                        currentStep === 3 ? "bg-primary text-on-primary" : "bg-surface-container-high text-on-surface-variant"
                      }`}
                    >
                      3
                    </span>
                    <span
                      className={`font-label-md text-label-md ${currentStep === 3 ? "step-active" : "step-inactive"}`}
                    >
                      Your Details
                    </span>
                  </div>
                </div>

                {/* Step 1 Content */}
                {currentStep === 1 && (
                  <div className="space-y-6 step-content-anim">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(servicesMap).map(([key, item]) => (
                        <label key={key} className="relative group cursor-pointer block">
                          <input
                            type="radio"
                            name="service"
                            checked={service === key}
                            onChange={() => setService(key)}
                            className="peer sr-only"
                          />
                          <div className="p-6 bg-white/60 backdrop-blur-sm border border-outline-variant rounded-xl transition-all-custom peer-checked:border-primary peer-checked:bg-clinical-blue-subtle hover:border-primary/50 h-full">
                            <div className="flex items-start justify-between mb-4">
                              <span className="material-symbols-outlined text-primary text-3xl">{item.icon}</span>
                              <span className="text-label-sm font-label-sm text-secondary bg-secondary-container/30 px-2 py-1 rounded">
                                {item.duration}
                              </span>
                            </div>
                            <h3 className="font-headline-md text-headline-md text-primary mb-2">{item.title}</h3>
                            <p className="font-body-md text-body-md text-secondary">{item.desc}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                    <div className="mt-12 flex justify-end">
                      <button
                        className="bg-primary text-on-primary px-10 py-4 rounded-lg font-label-md text-label-md hover:opacity-90 transition-all duration-200 cursor-pointer"
                        onClick={() => handleNextStep(2)}
                      >
                        Continue to Schedule
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2 Content */}
                {currentStep === 2 && (
                  <div className="space-y-8 step-content-anim">
                    <div className="bg-white/60 backdrop-blur-sm p-4 sm:p-8 border border-outline-variant rounded-2xl">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                        {/* Interactive Calendar Grid */}
                        <div>
                          <h4 className="font-headline-md text-headline-md text-primary mb-6">Select Date</h4>
                          <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center text-label-sm font-label-sm mb-4">
                            <div className="text-outline">M</div>
                            <div className="text-outline">T</div>
                            <div className="text-outline">W</div>
                            <div className="text-outline">T</div>
                            <div className="text-outline">F</div>
                            <div className="text-outline">S</div>
                            <div className="text-outline">S</div>
                          </div>
                          <div className="grid grid-cols-7 gap-1 sm:gap-2 text-center">
                            {/* Days offset placeholders for mock calendar */}
                            <div className="h-10 flex items-center justify-center text-outline-variant">28</div>
                            <div className="h-10 flex items-center justify-center text-outline-variant">29</div>
                            <div className="h-10 flex items-center justify-center text-outline-variant">30</div>

                            {/* Active Days */}
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((day) => {
                              // Sat / Sun (e.g. June 6, 7, 13, 14) are closed
                              const isWeekend = day === 6 || day === 7 || day === 13 || day === 14;
                              if (isWeekend) {
                                return (
                                  <div
                                    key={day}
                                    className="h-10 flex items-center justify-center text-outline-variant text-sm font-medium"
                                  >
                                    {day}
                                  </div>
                                );
                              }
                              return (
                                <button
                                  key={day}
                                  onClick={() => setSelectedDay(day)}
                                  className={`h-10 flex items-center justify-center rounded text-sm font-medium transition-colors cursor-pointer ${
                                    selectedDay === day
                                      ? "bg-primary text-on-primary font-bold"
                                      : "hover:bg-clinical-blue-subtle text-on-surface"
                                  }`}
                                >
                                  {day}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Interactive Time Slots */}
                        <div>
                          <h4 className="font-headline-md text-headline-md text-primary mb-6">Available Slots</h4>
                          <div className="grid grid-cols-2 gap-3">
                            {timeSlots.map((slot) => (
                              <button
                                key={slot}
                                onClick={() => setSelectedTime(slot)}
                                className={`py-3 px-4 border rounded-lg text-label-md font-label-md transition-all cursor-pointer ${
                                  selectedTime === slot
                                    ? "border-primary bg-clinical-blue-subtle text-primary font-bold"
                                    : "border-outline-variant hover:border-primary text-secondary"
                                }`}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-12 flex justify-between">
                      <button
                        className="border border-outline text-secondary px-8 py-4 rounded-lg font-label-md text-label-md hover:bg-surface-container-low transition-all cursor-pointer"
                        onClick={() => handleNextStep(1)}
                      >
                        Back
                      </button>
                      <button
                        className="bg-primary text-on-primary px-10 py-4 rounded-lg font-label-md text-label-md hover:opacity-90 transition-all cursor-pointer"
                        onClick={() => handleNextStep(3)}
                      >
                        Patient Details
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3 Content */}
                {currentStep === 3 && (
                  <form onSubmit={handleConfirm} className="space-y-8 step-content-anim">
                    <div className="bg-white/60 backdrop-blur-sm p-4 sm:p-8 border border-outline-variant rounded-2xl">
                      <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block font-label-md text-label-md text-secondary mb-2">First Name</label>
                            <input
                              type="text"
                              value={firstName}
                              onChange={(e) => {
                                setFirstName(e.target.value);
                                if (errors.firstName) setErrors((prev) => ({ ...prev, firstName: "" }));
                              }}
                              placeholder="John"
                              className="w-full px-4 py-3 border border-outline-variant rounded-lg focus:border-primary focus:ring-0 outline-none transition-all"
                            />
                            {errors.firstName && <p className="text-error text-xs mt-1">{errors.firstName}</p>}
                          </div>
                          <div>
                            <label className="block font-label-md text-label-md text-secondary mb-2">Last Name</label>
                            <input
                              type="text"
                              value={lastName}
                              onChange={(e) => {
                                setLastName(e.target.value);
                                if (errors.lastName) setErrors((prev) => ({ ...prev, lastName: "" }));
                              }}
                              placeholder="Doe"
                              className="w-full px-4 py-3 border border-outline-variant rounded-lg focus:border-primary focus:ring-0 outline-none transition-all"
                            />
                            {errors.lastName && <p className="text-error text-xs mt-1">{errors.lastName}</p>}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block font-label-md text-label-md text-secondary mb-2">Email Address</label>
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => {
                                setEmail(e.target.value);
                                if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                              }}
                              placeholder="john@example.com"
                              className="w-full px-4 py-3 border border-outline-variant rounded-lg focus:border-primary focus:ring-0 outline-none transition-all"
                            />
                            {errors.email && <p className="text-error text-xs mt-1">{errors.email}</p>}
                          </div>
                          <div>
                            <label className="block font-label-md text-label-md text-secondary mb-2">Phone Number</label>
                            <input
                              type="tel"
                              value={phone}
                              onChange={(e) => {
                                setPhone(e.target.value);
                                if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
                              }}
                              placeholder="+1 (555) 000-0000"
                              className="w-full px-4 py-3 border border-outline-variant rounded-lg focus:border-primary focus:ring-0 outline-none transition-all"
                            />
                            {errors.phone && <p className="text-error text-xs mt-1">{errors.phone}</p>}
                          </div>
                        </div>

                        <div>
                          <label className="block font-label-md text-label-md text-secondary mb-2">
                            Insurance Provider (Optional)
                          </label>
                          <input
                            type="text"
                            value={insurance}
                            onChange={(e) => setInsurance(e.target.value)}
                            placeholder="Provider name"
                            className="w-full px-4 py-3 border border-outline-variant rounded-lg focus:border-primary focus:ring-0 outline-none transition-all"
                          />
                        </div>

                        <div>
                          <label className="block font-label-md text-label-md text-secondary mb-2">
                            Reason for Visit / Symptoms
                          </label>
                          <textarea
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            placeholder="Tell us more about your needs..."
                            rows={3}
                            className="w-full px-4 py-3 border border-outline-variant rounded-lg focus:border-primary focus:ring-0 outline-none transition-all"
                          ></textarea>
                        </div>

                        <div className="flex items-start gap-3 py-2">
                          <input
                            type="checkbox"
                            id="terms"
                            checked={terms}
                            onChange={(e) => {
                              setTerms(e.target.checked);
                              if (errors.terms) setErrors((prev) => ({ ...prev, terms: "" }));
                            }}
                            className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary mt-1 cursor-pointer"
                          />
                          <label className="text-label-sm font-label-sm text-secondary cursor-pointer select-none" htmlFor="terms">
                            I agree to the privacy policy and patient terms of service.
                          </label>
                        </div>
                        {errors.terms && <p className="text-error text-xs">{errors.terms}</p>}
                      </div>
                    </div>

                    <div className="mt-12 flex justify-between">
                      <button
                        type="button"
                        className="border border-outline text-secondary px-8 py-4 rounded-lg font-label-md text-label-md hover:bg-surface-container-low transition-all cursor-pointer"
                        onClick={() => handleNextStep(2)}
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="bg-primary text-on-primary px-10 py-4 rounded-lg font-label-md text-label-md hover:opacity-90 transition-all shadow-lg shadow-primary/20 cursor-pointer"
                      >
                        Confirm Appointment
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Sticky Info Sidebar */}
          <aside className="lg:col-span-4 appointment-sidebar-panel">
            <div className="sticky top-32 space-y-6">
              {/* Clinic Image */}
              <div className="relative h-48 rounded-2xl overflow-hidden shadow-sm">
                <Image
                  className="object-cover"
                  alt="A bright, modern dental reception area with minimalist white marble counters"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCK1cIzqAbyPDfGAlnGgxQ3KUjX5X85pBOO1tEJoZ_SwHwok5U6gfVAM0BOSZzRFeSrwJ_xJm5KUP-1GuCbzbuQhXJjNEqo_S8rWz17S08iyANbk3icD23HQdHMVXGVLUbdmQXLw6jl4xsVh9jDWWx7Q7qYcGI9UpigzevDySrt6LiqiXslytr7BgUAE9xTmHvrZW-AbBEhMdlzTAxg0wkcJ7FgMjcuR_dqpYJ0HPSKLlV0MHE_oiYpmfPQ43pyPeU6VKdyRN--urY"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-primary/10 pointer-events-none"></div>
              </div>

              {/* Contact Card */}
              <div className="bg-white/60 backdrop-blur-sm border border-outline-variant rounded-2xl p-6">
                <h4 className="font-headline-md text-headline-md text-primary mb-6">Clinic Information</h4>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-primary mt-1">location_on</span>
                    <div>
                      <p className="font-label-md text-label-md text-on-surface font-semibold">123 Serenity Way</p>
                      <p className="text-label-sm font-label-sm text-secondary">Medical District, Suite 400</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-primary">call</span>
                    <p className="font-label-md text-label-md text-on-surface font-semibold">(555) 234-5678</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-primary">mail</span>
                    <p className="font-label-md text-label-md text-on-surface font-semibold">care@demo.com</p>
                  </div>
                </div>

                <div className="border-t border-outline-variant pt-6">
                  <p className="font-label-md text-label-md text-primary font-bold mb-4 uppercase tracking-wider">
                    Business Hours
                  </p>
                  <div className="space-y-2">
                    <div className="flex justify-between text-label-sm font-label-sm">
                      <span className="text-secondary">Mon - Thu</span>
                      <span className="text-on-surface font-semibold">8:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between text-label-sm font-label-sm">
                      <span className="text-secondary">Friday</span>
                      <span className="text-on-surface font-semibold">8:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between text-label-sm font-label-sm">
                      <span className="text-secondary">Sat - Sun</span>
                      <span className="text-error font-bold">Closed</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Certified Care Badge */}
              <div className="bg-clinical-blue-subtle rounded-xl p-6 border border-primary/10">
                <div className="flex items-center gap-3 mb-3">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    verified
                  </span>
                  <span className="font-label-md text-label-md text-primary font-bold">Certified Care</span>
                </div>
                <p className="text-label-sm font-label-sm text-secondary leading-relaxed">
                  All clinicians at demo are board-certified and utilize state-of-the-art sterilization technology.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </div>
  );
}
