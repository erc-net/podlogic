import React, { useState } from 'react';
import {
  FolderOpen,
  Building,
  PackageCheck,
  Settings,
  Check,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import type { PageId, ServiceItem } from '../types';
import { SERVICES_LIST } from '../data/podlogicData';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
}

const ACCENT_STYLES: Record<
  ServiceItem['accentColor'],
  {
    border: string;
    text: string;
    badgeBg: string;
    glow: string;
    hoverBorder: string;
    icon: React.ReactNode;
  }
> = {
  sky: {
    border: 'border-l-sky-500',
    hoverBorder: 'hover:border-sky-300',
    text: 'text-sky-700',
    badgeBg: 'bg-sky-50 group-hover:bg-sky-100',
    glow: 'rgba(14, 165, 233, 0.14)',
    icon: <FolderOpen className="w-6 h-6 text-sky-600 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />,
  },
  purple: {
    border: 'border-l-purple-600',
    hoverBorder: 'hover:border-purple-300',
    text: 'text-purple-700',
    badgeBg: 'bg-purple-50 group-hover:bg-purple-100',
    glow: 'rgba(147, 51, 234, 0.14)',
    icon: <Building className="w-6 h-6 text-purple-600 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" />,
  },
  blue: {
    border: 'border-l-blue-600',
    hoverBorder: 'hover:border-blue-300',
    text: 'text-blue-700',
    badgeBg: 'bg-blue-50 group-hover:bg-blue-100',
    glow: 'rgba(37, 99, 235, 0.14)',
    icon: <PackageCheck className="w-6 h-6 text-blue-600 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />,
  },
  emerald: {
    border: 'border-l-emerald-600',
    hoverBorder: 'hover:border-emerald-300',
    text: 'text-emerald-700',
    badgeBg: 'bg-emerald-50 group-hover:bg-emerald-100',
    glow: 'rgba(5, 150, 105, 0.14)',
    icon: <Settings className="w-6 h-6 text-emerald-600 transition-transform duration-500 group-hover:rotate-90" />,
  },
};

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [mousePos, setMousePos] = useState<{ x: number; y: number; index: number | null }>({
    x: 0,
    y: 0,
    index: null,
  });

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>,
    index: number
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      index,
    });
  };

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Custom Keyframe Animations */}
      <style>{`
        @keyframes fadeUp {
          0% {
            opacity: 0;
            transform: translateY(24px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes floatSlow {
          0%, 100% {
            transform: translate(0px, 0px) scale(1);
          }
          50% {
            transform: translate(20px, -25px) scale(1.05);
          }
        }
        .animate-fade-up {
          opacity: 0;
          animation: fadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-blob {
          animation: floatSlow 10s ease-in-out infinite;
        }
        .animate-blob-delayed {
          animation: floatSlow 12s ease-in-out 3s infinite reverse;
        }
      `}</style>

      {/* Subtle Architectural Dot Pattern & Ambient Glowing Orbs */}
      <div
        className="pointer-events-none absolute inset-0 -z-20 opacity-[0.35]"
        style={{
          backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="pointer-events-none absolute -top-24 -left-24 -z-10 h-96 w-96 rounded-full bg-sky-300/25 blur-3xl animate-blob" />
      <div className="pointer-events-none absolute top-1/2 -right-24 -z-10 h-96 w-96 rounded-full bg-purple-300/20 blur-3xl animate-blob-delayed" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-sky-200/80 shadow-sm mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-sky-800 font-mono">
              BPO &amp; Operations Capabilities
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-2">
            PodLogic{' '}
            <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Core Services
            </span>
          </h1>
          <p className="text-slate-600 mt-4 text-base sm:text-lg leading-relaxed">
            We support high-volume corporate workflows from Bulawayo so your
            internal team can focus on customers, growth, and decision-making.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {SERVICES_LIST.map((service, idx) => {
            const style = ACCENT_STYLES[service.accentColor];
            const isHovered = mousePos.index === idx;

            return (
              <div
                key={service.number}
                onMouseMove={(e) => handleMouseMove(e, idx)}
                onMouseLeave={() => setMousePos({ x: 0, y: 0, index: null })}
                style={{ animationDelay: `${150 + idx * 120}ms` }}
                className={`animate-fade-up group relative overflow-hidden glass-card-light bg-white/85 backdrop-blur-md p-8 rounded-2xl flex flex-col justify-between border border-slate-200/80 border-l-4 ${style.border} ${style.hoverBorder} shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300`}
              >
                {/* Interactive Cursor Spotlight Glow */}
                <div
                  className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
                  style={{
                    opacity: isHovered ? 1 : 0,
                    background: `radial-gradient(450px circle at ${mousePos.x}px ${mousePos.y}px, ${style.glow}, transparent 65%)`,
                  }}
                />

                {/* Subtle Large Watermark Number in Background */}
                <span className="pointer-events-none absolute -bottom-6 -right-3 text-8xl font-black font-mono text-slate-900/[0.03] select-none transition-transform duration-500 group-hover:scale-110 group-hover:-translate-x-2">
                  {service.number}
                </span>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className={`${style.text} font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-slate-100/80 tracking-wider`}
                    >
                      MODULE {service.number}
                    </span>
                    <div
                      className={`p-3 rounded-xl ${style.badgeBg} transition-colors duration-300 shadow-xs`}
                    >
                      {style.icon}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-slate-950 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5 text-xs text-slate-700 mb-8 font-semibold">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2.5 transition-transform duration-200 group-hover:translate-x-1"
                      >
                        <span
                          className={`flex items-center justify-center w-5 h-5 rounded-full ${style.badgeBg}`}
                        >
                          <Check className={`w-3.5 h-3.5 shrink-0 ${style.text}`} />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className={`relative z-10 inline-flex items-center gap-2 ${style.text} font-bold text-sm self-start group/btn`}
                >
                  <span className="relative">
                    {service.inquiryLabel}
                    <span className="absolute left-0 -bottom-0.5 w-0 h-0.5 bg-current transition-all duration-300 group-hover/btn:w-full" />
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Viby Bottom Interactive Callout */}
        <div
          style={{ animationDelay: '650ms' }}
          className="animate-fade-up mt-14 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-8 sm:p-10 text-white shadow-xl relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-sky-500/20 blur-2xl" />
          <div className="relative z-10 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-sky-400 text-xs font-mono uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Tailored Pod Architecture</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-bold">
              Need a custom hybrid workflow?
            </h4>
            <p className="text-slate-300 text-sm mt-1 max-w-xl">
              Combine document processing, back-office admin, and logistics
              coordination into a single dedicated Bulawayo operations pod.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="relative z-10 shrink-0 inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg shadow-sky-500/25 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <span>Build Your Pod</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};