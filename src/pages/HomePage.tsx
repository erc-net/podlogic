import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  FileText,
  Building2,
  ClipboardCheck,
  Network,
  TrendingUp,
  Boxes,
  Phone,
  Globe,
  CheckCircle2,
  Clock,
  Activity,
  FolderCheck,
} from 'lucide-react';
import type { PageId } from '../types';
import { ONBOARDING_STAGES } from '../data/podlogicData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === 'left'
      ? 'perspective(1200px) rotateY(14deg) translateX(-36px) translateZ(-50px) scale(0.95)'
      : direction === 'right'
      ? 'perspective(1200px) rotateY(-14deg) translateX(36px) translateZ(-50px) scale(0.95)'
      : 'perspective(1200px) rotateX(16deg) translateY(40px) translateZ(-60px) scale(0.95)';

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? 'perspective(1200px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0) scale(1)'
          : hiddenTransform,
        transition: `transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, opacity 0.75s ease-out ${delay}ms`,
        transformStyle: 'preserve-3d',
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
};

/**
 * Interactive 3D Tilt Card with Realistic Specular Lighting & Z-Pop Children
 */
interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  maxTilt = 8,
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
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: 'transform 0.08s ease-out',
    });
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.25,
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
      className={`relative overflow-visible ${className}`}
    >
      {/* Realistic light reflection clipped inside card */}
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden z-20">
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.9), transparent 60%)`,
          }}
        />
      </div>
      {children}
    </div>
  );
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeTaskIndex, setActiveTaskIndex] = useState(0);

  // Trigger initial 3D entrance on mount
  useEffect(() => {
    const timer = requestAnimationFrame(() => setHeroLoaded(true));
    return () => cancelAnimationFrame(timer);
  }, []);

  // Scroll-driven 3D parallax movement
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

  // Realistic live back-office task cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTaskIndex((prev) => (prev + 1) % 3);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // Subtle scroll-linked 3D tilt for the hero dashboard
  const heroScrollRotateX = Math.min(scrollY * 0.018, 10);
  const heroScrollRotateY = Math.max(-scrollY * 0.012, -8);
  const heroScrollTranslateY = Math.min(scrollY * 0.08, 45);

  return (
    <section className="overflow-x-clip">
      <style>{`
        @keyframes officeFloat3D {
          0%, 100% {
            transform: perspective(1000px) translate3d(0px, 0px, 24px) rotateX(0deg) rotateY(0deg);
          }
          50% {
            transform: perspective(1000px) translate3d(0px, -10px, 38px) rotateX(3deg) rotateY(-3deg);
          }
        }
        @keyframes officeFloatReverse3D {
          0%, 100% {
            transform: perspective(1000px) translate3d(0px, 0px, 20px) rotateX(0deg) rotateY(0deg);
          }
          50% {
            transform: perspective(1000px) translate3d(6px, 8px, 34px) rotateX(-3deg) rotateY(3deg);
          }
        }
        @keyframes docProgressBar {
          0% { width: 18%; }
          50% { width: 88%; }
          100% { width: 100%; }
        }
        @keyframes gridPerspectiveDrift {
          0% { background-position: 0px 0px; }
          100% { background-position: 40px 40px; }
        }
        .animate-office-float {
          animation: officeFloat3D 5.5s ease-in-out infinite;
          transform-style: preserve-3d;
        }
        .animate-office-float-delayed {
          animation: officeFloatReverse3D 6.5s ease-in-out infinite 1.2s;
          transform-style: preserve-3d;
        }
        .animate-doc-progress {
          animation: docProgressBar 2.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .office-3d-grid {
          background-image: linear-gradient(to right, rgba(14, 165, 233, 0.08) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(14, 165, 233, 0.08) 1px, transparent 1px);
          background-size: 40px 40px;
          animation: gridPerspectiveDrift 18s linear infinite;
        }
      `}</style>

      {/* HERO SECTION */}
      <div className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        {/* 3D Perspective Office Floor Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 office-3d-grid opacity-70"
          style={{
            transform: `perspective(900px) rotateX(55deg) translateY(${-120 + scrollY * 0.15}px) scale(1.6)`,
            transformOrigin: 'center top',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.6), transparent 75%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.6), transparent 75%)',
          }}
        />

        {/* Ambient 3D Depth Orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sky-400/15 blur-3xl animate-office-float"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-32 -right-24 w-96 h-96 rounded-full bg-purple-400/15 blur-3xl animate-office-float-delayed"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* LEFT HERO CONTENT - 3D ENTRANCE ON PAGE OPEN */}
            <div
              className="lg:col-span-7 space-y-6 text-center lg:text-left"
              style={{
                opacity: heroLoaded ? 1 : 0,
                transform: heroLoaded
                  ? 'perspective(1200px) translate3d(0, 0, 0) rotateX(0deg)'
                  : 'perspective(1200px) translate3d(-28px, 28px, -50px) rotateX(8deg)',
                transition:
                  'transform 0.95s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s ease-out',
              }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-sky-300 text-sky-800 text-xs font-bold uppercase tracking-wider shadow-sm backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
                Dedicated BPO &amp; Operations Hub
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-slate-900">
                Back-Office Administration Support That <br />
                <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Keeps Operations Moving
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-700 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
                Your front office cannot perform if the back office is overloaded.
                PodLogic supports documentation, CRM updates, record management,
                order processing, tenant and broader Real Estate management, claims
                admin, and daily operational tasks so your internal team can focus
                on customers, growth, and decision-making.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-bold text-sm uppercase tracking-wider shadow-lg shadow-sky-500/25 transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  Schedule Discovery Call <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="px-8 py-4 rounded-xl bg-white/90 hover:bg-white border border-slate-300 text-slate-800 font-semibold text-sm transition shadow-sm backdrop-blur-md"
                >
                  Explore Solutions
                </button>
              </div>

              {/* ADVANTAGE STATS */}
              <div className="pt-8 grid grid-cols-3 gap-4 border-t border-slate-300/80">
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-sky-700">
                    UK / EU / US
                  </div>
                  <div className="text-[11px] text-slate-600 uppercase font-bold tracking-wider mt-1">
                    Aligned Time Zones
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    Top-Tier
                  </div>
                  <div className="text-[11px] text-slate-600 uppercase font-bold tracking-wider mt-1">
                    Graduate Talent
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-purple-700">
                    2-4 Weeks
                  </div>
                  <div className="text-[11px] text-slate-600 uppercase font-bold tracking-wider mt-1">
                    Structured Onboarding
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT 3D FLOATING OFFICE OPERATIONS WORKSPACE */}
            <div
              className="lg:col-span-5 relative"
              style={{
                opacity: heroLoaded ? 1 : 0,
                transform: heroLoaded
                  ? `perspective(1200px) translate3d(0, ${heroScrollTranslateY}px, 0) rotateX(${heroScrollRotateX}deg) rotateY(${heroScrollRotateY}deg)`
                  : 'perspective(1200px) translate3d(36px, 32px, -70px) rotateY(-12deg) rotateX(8deg)',
                transition: heroLoaded
                  ? 'transform 0.15s ease-out'
                  : 'transform 1.05s cubic-bezier(0.22, 1, 0.36, 1) 140ms, opacity 0.85s ease-out 140ms',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Floating 3D Office Telemetry Badge - Top Right */}
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/95 border border-emerald-200 shadow-lg backdrop-blur-md absolute -top-5 -right-4 z-30 animate-office-float"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <FolderCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                    Daily Queue
                  </div>
                  <div className="text-xs font-extrabold text-slate-900 flex items-center gap-1">
                    99.4% SLA Met
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                </div>
              </div>

              {/* Floating 3D Office Shift Clock Badge - Bottom Left */}
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-slate-900/95 text-white border border-slate-700 shadow-xl backdrop-blur-md absolute -bottom-5 -left-5 z-30 animate-office-float-delayed"
              >
                <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase">
                    UK Desk Sync
                  </div>
                  <div className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Live Handover Ready
                  </div>
                </div>
              </div>

              <Tilt3DCard
                maxTilt={8}
                className="glass-card-light rounded-2xl p-6 space-y-4 shadow-2xl border border-white/70"
              >
                {/* Top Office Desk Bar */}
                <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-xs font-mono font-bold text-emerald-700">
                      OPERATIONS HUB: ACTIVE
                    </span>
                  </div>
                  <span className="text-xs text-slate-500 font-mono font-bold flex items-center gap-1">
                    <Activity className="w-3.5 h-3.5 text-sky-600" />
                    24/7 SUPPORT
                  </span>
                </div>

                {/* Live Office Task Pipeline with Realistic Progress Bar */}
                <div className="bg-slate-50/90 border border-slate-200/80 rounded-xl p-3 space-y-2">
                  <div className="flex justify-between items-center text-[11px] font-mono">
                    <span className="font-bold text-slate-700">
                      ACTIVE WORKFLOW STREAM
                    </span>
                    <span className="text-sky-700 font-bold">
                      {activeTaskIndex === 0
                        ? 'Syncing CRM Records...'
                        : activeTaskIndex === 1
                        ? 'Auditing Tenant Leases...'
                        : 'Processing Claims Batch...'}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 rounded-full animate-doc-progress" />
                  </div>
                </div>

                {/* 3D Layered Office Task Cards */}
                <div className="space-y-3" style={{ transformStyle: 'preserve-3d' }}>
                  <div
                    className={`bg-white/95 p-3.5 rounded-xl border flex items-center justify-between transition-all duration-500 ${
                      activeTaskIndex === 0
                        ? 'border-sky-400 shadow-md translate-x-1.5 scale-[1.01]'
                        : 'border-slate-200/90 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center shrink-0 font-bold">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">
                          Documentation &amp; CRM Updates
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Record management &amp; data entry
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-sky-800 bg-sky-100 px-2 py-1 rounded border border-sky-200">
                      {activeTaskIndex === 0 ? 'ACTIVE' : 'VERIFIED'}
                    </span>
                  </div>

                  <div
                    className={`bg-white/95 p-3.5 rounded-xl border flex items-center justify-between transition-all duration-500 ${
                      activeTaskIndex === 1
                        ? 'border-purple-400 shadow-md translate-x-1.5 scale-[1.01]'
                        : 'border-slate-200/90 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center shrink-0 font-bold">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">
                          Tenant &amp; Real Estate Admin
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Broader portfolio management
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-purple-800 bg-purple-100 px-2 py-1 rounded border border-purple-200">
                      {activeTaskIndex === 1 ? 'ACTIVE' : 'STREAMLINED'}
                    </span>
                  </div>

                  <div
                    className={`bg-white/95 p-3.5 rounded-xl border flex items-center justify-between transition-all duration-500 ${
                      activeTaskIndex === 2
                        ? 'border-emerald-400 shadow-md translate-x-1.5 scale-[1.01]'
                        : 'border-slate-200/90 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 font-bold">
                        <ClipboardCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">
                          Claims Admin &amp; Order Processing
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Accurate daily workflow execution
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-100 px-2 py-1 rounded border border-emerald-200">
                      24/7 SLA
                    </span>
                  </div>
                </div>

                {/* UK Contact Footer */}
                <div className="bg-slate-900 p-4 rounded-xl text-xs text-slate-300 space-y-2 shadow-md">
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <span className="font-medium text-slate-400">
                      UK Enquiries (Mon - Fri):
                    </span>
                    <a
                      href="tel:+442079460921"
                      className="inline-flex items-center gap-1.5 text-white font-bold hover:text-sky-400 transition"
                    >
                      <Phone className="w-3.5 h-3.5 text-sky-400" />
                      +44 20 7946 0921
                    </a>
                  </div>
                  <div className="flex flex-wrap justify-between items-center gap-2 pt-2 border-t border-slate-800">
                    <a
                      href="https://www.podlogic.co.uk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-300 hover:text-sky-400 transition"
                    >
                      <Globe className="w-3.5 h-3.5 text-sky-400" />
                      www.podlogic.co.uk
                    </a>
                    <a
                      href="mailto:hub@podlogic.co.uk"
                      className="text-sky-400 font-bold hover:underline"
                    >
                      hub@podlogic.co.uk
                    </a>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </div>
      </div>

      {/* COMMERCIAL ADVANTAGE SECTION */}
      <div className="py-16 bg-white/75 border-t border-b border-slate-300/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal3D className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-xs font-bold uppercase tracking-widest text-sky-700 mb-2 font-mono">
              Commercial Advantage
            </h2>
            <p className="text-2xl sm:text-4xl font-extrabold text-slate-900">
              Optimize Corporate Operations &amp; Back Office
            </p>
            <p className="text-slate-600 text-sm mt-3 leading-relaxed">
              Discover how PodLogic enhances your enterprise efficiency with
              professional back-office solutions. The time zone lines up, top-tier
              graduates deliver exceptional accuracy, the English fluency is a
              natural fit, and operating a dedicated offshore hub versus a
              UK-based team provides a genuine commercial advantage.
            </p>
          </Reveal3D>

          <div className="grid md:grid-cols-3 gap-8">
            <Reveal3D delay={0}>
              <Tilt3DCard className="glass-card-light p-8 rounded-2xl h-full shadow-sm hover:shadow-xl transition-shadow group">
                <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-xl flex items-center justify-center mb-6 border border-sky-200 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <Network className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  Streamlined Back Office
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Streamline daily operations and internal processes, ensuring your
                  business environment runs smoothly and efficiently every day.
                </p>
              </Tilt3DCard>
            </Reveal3D>

            <Reveal3D delay={140}>
              <Tilt3DCard className="glass-card-light p-8 rounded-2xl h-full shadow-sm hover:shadow-xl transition-shadow group">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-6 border border-purple-200 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  Process Optimization
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Leverage graduate-level employees integrated into your operational
                  frameworks, designed specifically to elevate productivity and
                  reduce administrative friction.
                </p>
              </Tilt3DCard>
            </Reveal3D>

            <Reveal3D delay={280}>
              <Tilt3DCard className="glass-card-light p-8 rounded-2xl h-full shadow-sm hover:shadow-xl transition-shadow group">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 border border-blue-200 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                  <Boxes className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  Enterprise Solutions
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Implement scalable solutions tailored to meeting you at your point
                  of need—whether at start-up, growth, scaling, or improving
                  internal workflows.
                </p>
              </Tilt3DCard>
            </Reveal3D>
          </div>
        </div>
      </div>

      {/* 6-STAGE ONBOARDING PROCESS */}
      <div className="py-20 border-t border-slate-300/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal3D className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-700 font-mono">
              Seamless Integration
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              How We Get You Live
            </h2>
            <p className="text-slate-700 mt-3 text-sm leading-relaxed">
              Outsourcing fails at the handover far more often than it fails in
              delivery. This is the six-stage process PodLogic runs before a new
              operation goes live, ensuring zero friction and complete clarity.
              Typical onboarding takes <strong>two to four weeks</strong>,
              depending on process complexity.
            </p>
          </Reveal3D>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ONBOARDING_STAGES.map((item, index) => (
              <Reveal3D key={item.stage} delay={index * 100}>
                <Tilt3DCard
                  maxTilt={6}
                  className={`glass-card-light p-6 rounded-2xl border-l-4 h-full shadow-sm hover:shadow-lg transition-shadow ${item.borderColor}`}
                >
                  <div
                    className={`text-xs font-mono ${item.textColor} mb-2 font-bold`}
                  >
                    {item.stage}
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {item.description}
                  </p>
                </Tilt3DCard>
              </Reveal3D>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};