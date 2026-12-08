import React, { useEffect, useRef, useState } from 'react';
import {
  Phone,
  Mail,
  Link,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
  Globe,
  Clock,
} from 'lucide-react';
import type { ContactFormData } from '../types';

const INITIAL_FORM_STATE: ContactFormData = {
  name: '',
  email: '',
  phone: '',
  service: 'Back-Office Administration',
  message: '',
};

/**
 * 3D Scroll & Mount Reveal Wrapper
 */
interface Reveal3DProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'left' | 'right';
}

const Reveal3D: React.FC<Reveal3DProps> = ({
  children,
  delay = 0,
  className = '',
  direction = 'up',
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'left'
      ? 'perspective(1200px) rotateY(12deg) translateX(-32px) translateZ(-40px) scale(0.96)'
      : direction === 'right'
      ? 'perspective(1200px) rotateY(-12deg) translateX(32px) translateZ(-40px) scale(0.96)'
      : 'perspective(1200px) rotateX(14deg) translateY(36px) translateZ(-50px) scale(0.96)';

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? 'perspective(1200px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0) scale(1)'
          : hiddenTransform,
        transition: `transform 0.85s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, opacity 0.75s ease-out ${delay}ms`,
        transformStyle: 'preserve-3d',
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
};

/**
 * Interactive 3D Tilt Card with Realistic Specular Lighting
 */
interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  maxTilt = 5,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({
    transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    transition: 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
  });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`,
      transition: 'transform 0.08s ease-out',
    });
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.18,
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      transition: 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
    });
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ ...style, transformStyle: 'preserve-3d' }}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.85), transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pageLoaded, setPageLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    variant: 'success' | 'info';
  }>({
    visible: false,
    message: '',
    variant: 'success',
  });

  useEffect(() => {
    const timer = requestAnimationFrame(() => setPageLoaded(true));
    return () => cancelAnimationFrame(timer);
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/hub@podlogic.co.uk',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            service_interest: formData.service,
            message: formData.message,
            _subject: `New PodLogic Inquiry from ${formData.name}`,
          }),
        }
      );

      if (response.ok) {
        setToast({
          visible: true,
          message: `Thank you, ${formData.name}! Your inquiry has been sent directly to hub@podlogic.co.uk. Our team will reach out within 24 hours.`,
          variant: 'success',
        });
        setFormData(INITIAL_FORM_STATE);
      } else {
        setToast({
          visible: true,
          message: `Thank you, ${formData.name}! Your request has been logged. You can also reach us directly at hub@podlogic.co.uk.`,
          variant: 'info',
        });
      }
    } catch {
      setToast({
        visible: true,
        message: `Thank you, ${formData.name}! Your submission is acknowledged. If you face any issues, contact hub@podlogic.co.uk directly.`,
        variant: 'info',
      });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setToast((prev) => ({ ...prev, visible: false }));
      }, 8000);
    }
  };

  return (
    <section className="relative py-16 overflow-x-clip">
      <style>{`
        @keyframes contactFloat3D {
          0%, 100% {
            transform: perspective(1000px) translate3d(0px, 0px, 16px) rotateX(0deg);
          }
          50% {
            transform: perspective(1000px) translate3d(0px, -10px, 28px) rotateX(2deg);
          }
        }
        @keyframes toastPop3D {
          0% {
            opacity: 0;
            transform: perspective(900px) translateY(14px) rotateX(-12deg) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: perspective(900px) translateY(0px) rotateX(0deg) scale(1);
          }
        }
        @keyframes contactGridDrift {
          0% { background-position: 0px 0px; }
          100% { background-position: 40px 40px; }
        }
        .animate-contact-float {
          animation: contactFloat3D 6s ease-in-out infinite;
          transform-style: preserve-3d;
        }
        .animate-toast-3d {
          animation: toastPop3D 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .contact-3d-grid {
          background-image: linear-gradient(to right, rgba(14, 165, 233, 0.07) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(14, 165, 233, 0.07) 1px, transparent 1px);
          background-size: 40px 40px;
          animation: contactGridDrift 20s linear infinite;
        }
      `}</style>

      {/* 3D Perspective Floor Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 contact-3d-grid opacity-65"
        style={{
          transform: `perspective(900px) rotateX(55deg) translateY(${-100 + scrollY * 0.12}px) scale(1.5)`,
          transformOrigin: 'center top',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.55), transparent 75%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,0.55), transparent 75%)',
        }}
      />

      {/* Ambient 3D Floating Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-24 w-80 h-80 rounded-full bg-sky-400/15 blur-3xl animate-contact-float"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -right-24 w-80 h-80 rounded-full bg-purple-400/15 blur-3xl animate-contact-float"
        style={{ animationDelay: '2s' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* HEADER - 3D ENTRANCE ON PAGE LOAD */}
        <div
          className="text-center max-w-2xl mx-auto mb-12"
          style={{
            opacity: pageLoaded ? 1 : 0,
            transform: pageLoaded
              ? 'perspective(1200px) translate3d(0, 0, 0) rotateX(0deg)'
              : 'perspective(1200px) translate3d(0, 28px, -50px) rotateX(10deg)',
            transition:
              'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s ease-out',
          }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-sky-300 text-sky-800 text-xs font-bold uppercase tracking-wider shadow-sm backdrop-blur-md mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            Schedule Discovery Call
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mt-1">
            Schedule Your Next Appointment Hassle-Free
          </h1>
          <p className="text-slate-600 mt-4 text-sm leading-relaxed">
            Our team is available to discuss your outsourcing requirements,
            answer questions about our services, and help you understand how we
            can support your business.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* CONTACT DETAILS CARD - 3D LEFT ENTRANCE + TILT */}
          <Reveal3D direction="left" delay={100} className="lg:col-span-5 space-y-6">
            <Tilt3DCard
              maxTilt={5}
              className="glass-card-light p-8 rounded-2xl border border-slate-200/90 space-y-7 shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <h3 className="text-xl font-bold text-slate-900">
                  Direct Communication
                </h3>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  <Clock className="w-3 h-3" />
                  UK Desk Active
                </span>
              </div>

              {/* PHONE */}
              <div className="flex items-start gap-4 group transition-transform duration-300 hover:translate-x-1.5">
                <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-xl flex items-center justify-center shrink-0 border border-sky-200 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase font-mono font-bold">
                    UK Phone Contact
                  </div>
                  <a
                    href="tel:+447307276303"
                    className="text-lg font-bold text-slate-900 hover:text-sky-600 transition block mt-0.5"
                  >
                    +44 7307276303
                  </a>
                  <div className="text-xs text-slate-500 mt-1">
                    Enquiries Monday to Friday
                  </div>
                </div>
              </div>

              {/* EMAIL */}
              <div className="flex items-start gap-4 group transition-transform duration-300 hover:translate-x-1.5">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center shrink-0 border border-purple-200 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase font-mono font-bold">
                    Email Enquiries
                  </div>
                  <a
                    href="mailto:hub@podlogic.co.uk"
                    className="text-lg font-bold text-slate-900 hover:text-purple-600 transition block mt-0.5"
                  >
                    hub@podlogic.co.uk
                  </a>
                  <div className="text-xs text-slate-500 mt-1">
                    Client service delivery 24/7 by agreed support model
                  </div>
                </div>
              </div>

              {/* OFFICIAL WEBSITE */}
              <div className="flex items-start gap-4 group transition-transform duration-300 hover:translate-x-1.5">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center shrink-0 border border-emerald-200 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase font-mono font-bold">
                    Official Website
                  </div>
                  <a
                    href="https://www.podlogic.co.uk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-bold text-slate-900 hover:text-emerald-600 transition block mt-0.5"
                  >
                    www.podlogic.co.uk
                  </a>
                  <div className="text-xs text-slate-500 mt-1">
                    UK &amp; International BPO Operations
                  </div>
                </div>
              </div>

              {/* LINKEDIN */}
              <div className="flex items-start gap-4 group transition-transform duration-300 hover:translate-x-1.5">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center shrink-0 border border-blue-200 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Link className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase font-mono font-bold">
                    Official Network
                  </div>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-bold text-slate-900 hover:text-sky-600 transition block mt-0.5"
                  >
                    PodLogic LinkedIn
                  </a>
                  <div className="text-xs text-slate-500 mt-1">
                    Follow our official updates and insights
                  </div>
                </div>
              </div>

              {/* OPERATIONS COVERAGE */}
              <div className="flex items-start gap-4 pt-4 border-t border-slate-200 group transition-transform duration-300 hover:translate-x-1.5">
                <div className="w-12 h-12 bg-slate-100 text-slate-700 rounded-xl flex items-center justify-center shrink-0 border border-slate-200">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase font-mono font-bold">
                    Delivery Operations Hub
                  </div>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">
                    Dedicated BPO Hub (Servicing UK, EU &amp; US Time Zones)
                  </p>
                </div>
              </div>
            </Tilt3DCard>
          </Reveal3D>

          {/* CONTACT FORM - 3D RIGHT ENTRANCE + SUBTLE TILT */}
          <Reveal3D direction="right" delay={200} className="lg:col-span-7">
            <Tilt3DCard
              maxTilt={3}
              className="glass-card-light p-8 rounded-2xl border border-slate-200/90 shadow-xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-slate-900">
                  Book a Discovery Call
                </h3>
                <span className="text-xs font-mono font-semibold text-sky-700 bg-sky-50 border border-sky-200 px-3 py-1 rounded-full">
                  &lt; 24h Response SLA
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="transition-transform duration-200 focus-within:-translate-y-0.5">
                    <label
                      htmlFor="form-name"
                      className="block text-xs text-slate-600 uppercase font-bold mb-1"
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="form-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Smith"
                      className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-slate-800 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-100 transition shadow-sm"
                    />
                  </div>
                  <div className="transition-transform duration-200 focus-within:-translate-y-0.5">
                    <label
                      htmlFor="form-email"
                      className="block text-xs text-slate-600 uppercase font-bold mb-1"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="form-email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@company.co.uk"
                      className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-slate-800 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-100 transition shadow-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="transition-transform duration-200 focus-within:-translate-y-0.5">
                    <label
                      htmlFor="form-phone"
                      className="block text-xs text-slate-600 uppercase font-bold mb-1"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="form-phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+44 7307276303"
                      className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-slate-800 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-100 transition shadow-sm"
                    />
                  </div>
                  <div className="transition-transform duration-200 focus-within:-translate-y-0.5">
                    <label
                      htmlFor="form-service"
                      className="block text-xs text-slate-600 uppercase font-bold mb-1"
                    >
                      Service Area of Interest
                    </label>
                    <select
                      id="form-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-slate-800 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-100 transition shadow-sm"
                    >
                      <option>Back-Office Administration</option>
                      <option>Tenant &amp; Real Estate Admin</option>
                      <option>Claims Admin &amp; Order Processing</option>
                      <option>Process Automation &amp; Consulting</option>
                    </select>
                  </div>
                </div>

                <div className="transition-transform duration-200 focus-within:-translate-y-0.5">
                  <label
                    htmlFor="form-message"
                    className="block text-xs text-slate-600 uppercase font-bold mb-1"
                  >
                    Operations &amp; Volume Details *
                  </label>
                  <textarea
                    id="form-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your team size, volumes, and requirements..."
                    className="w-full bg-white border border-slate-300 rounded-lg px-4 py-3 text-slate-800 text-sm focus:outline-none focus:border-sky-600 focus:ring-2 focus:ring-sky-100 transition shadow-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 disabled:opacity-70 text-white font-bold transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 shadow-md hover:shadow-lg shadow-sky-500/20 flex items-center justify-center gap-2 uppercase text-xs tracking-wider"
                >
                  <span>
                    {isSubmitting
                      ? 'Transmitting Request...'
                      : 'Request Discovery Call'}
                  </span>
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </button>
              </form>

              {/* SUCCESS / ERROR TOAST */}
              {toast.visible && (
                <div
                  className={`mt-4 p-4 rounded-xl border text-sm text-center shadow-sm flex items-center justify-center gap-2 animate-toast-3d ${
                    toast.variant === 'success'
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                      : 'bg-sky-50 border-sky-300 text-sky-800'
                  }`}
                >
                  <CheckCircle2
                    className={`w-5 h-5 shrink-0 ${
                      toast.variant === 'success'
                        ? 'text-emerald-600'
                        : 'text-sky-600'
                    }`}
                  />
                  <span>{toast.message}</span>
                </div>
              )}
            </Tilt3DCard>
          </Reveal3D>
        </div>
      </div>
    </section>
  );
};