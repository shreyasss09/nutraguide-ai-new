import React, { useEffect, useRef } from 'react';
import {
  HeartPulse, ClipboardList, LayoutDashboard, ShieldCheck,
  AlertTriangle, CheckCircle2, ArrowRight, Clock, Stethoscope,
  Lock, Star, Users, ChevronDown, Baby, Activity, Leaf
} from 'lucide-react';

// Scroll reveal hook
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function LandingPage({ onStart }) {
  useScrollReveal();

  const features = [
    {
      icon: <HeartPulse className="w-6 h-6" />,
      title: 'Step-by-Step Feeding Support',
      desc: 'Precision formula preparation guides, routine optimization, and daily support tailored to your infant\'s specific growth curve and developmental stage.',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: '24/7 AI Assistance',
      desc: 'Immediate clinical-grade answers to feeding concerns at any hour — 2am anxiety about latch? Sunday formula question? We\'re always here.',
    },
    {
      icon: <LayoutDashboard className="w-6 h-6" />,
      title: 'Pediatrician-Friendly Tracking',
      desc: 'Seamlessly sync feeding logs and growth data directly with your pediatrician\'s clinical dashboard for better continuity of care.',
    },
  ];

  const steps = [
    {
      num: '01',
      title: 'Parent Onboarding',
      desc: 'Securely input infant growth data, formula type, feeding milestones, and clinical notes from your last pediatric visit.',
    },
    {
      num: '02',
      title: 'Personalized Support',
      desc: 'Receive AI-guided feeding schedules and preparation checklists tailored to your baby\'s specific nutritional needs and growth curve.',
    },
    {
      num: '03',
      title: 'Ongoing Care Continuity',
      desc: 'Synchronize data with your pediatrician for data-driven checkups and better clinical alignment between visits.',
    },
  ];

  const trustBadges = [
    { icon: <ShieldCheck className="w-5 h-5" />, label: 'GDPR Compliant' },
    { icon: <Lock className="w-5 h-5" />, label: 'HIPAA Ready' },
    { icon: <CheckCircle2 className="w-5 h-5" />, label: 'SOC2 Certified' },
  ];

  const faqs = [
    {
      q: 'Is NutriGuide AI a replacement for my pediatrician?',
      a: 'Absolutely not — and we\'re transparent about that. NutriGuide AI is a clinical support tool that empowers you with evidence-based knowledge between visits. Your pediatrician always has the final word.',
    },
    {
      q: 'How is the AI trained?',
      a: 'Our system prompt is built on peer-reviewed pediatric nutrition literature, WHO infant feeding guidelines, and AAP recommendations. We never promote commercial formula brands or products.',
    },
    {
      q: 'Is my baby\'s data secure?',
      a: 'All health data is encrypted end-to-end. We are HIPAA-ready and GDPR compliant. We will never sell your data to advertisers or third parties.',
    },
    {
      q: 'What age range does NutriGuide cover?',
      a: 'NutriGuide AI specializes in the 0–24 month window — covering neonatal feeding, breastfeeding, formula introduction, solid food transitions, and nutritional milestones through toddlerhood.',
    },
  ];

  return (
    <div className="pt-16">
      {/* ─── HERO ─── */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden hero-blob bg-clinical">
        {/* Decorative circles */}
        <div className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full bg-primary/5 -translate-y-1/4 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-teal-50 translate-y-1/2 -translate-x-1/2 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-widest uppercase py-1.5 px-4 rounded-full mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Clinically Validated Guidance
            </div>

            <h1 className="text-5xl lg:text-6xl font-serif leading-[1.12] mb-6 text-dark">
              Safe Infant{' '}
              <span className="block">Nutrition Guidance,</span>
              <span className="block">Backed by{' '}
                <span className="text-primary italic">Clinical Logic</span>
              </span>
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg">
              NutriGuide AI helps parents manage formula feeding with confidence through doctor-linked guidance, feeding support, and safety-focused recommendations — available 24/7.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <button
                onClick={onStart}
                className="group flex items-center gap-2 bg-dark text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-primary transition-all shadow-md hover:shadow-lg hover:-translate-y-px"
              >
                Start Free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="#how-it-works"
                className="flex items-center gap-2 bg-white text-dark px-7 py-3.5 rounded-xl font-semibold border border-gray-200 hover:border-primary/40 hover:shadow-md transition-all"
              >
                See How It Works
              </a>
            </div>

            <div className="flex flex-wrap gap-6 text-xs font-bold uppercase tracking-widest text-gray-400">
              <span className="flex items-center gap-1.5">
                <Stethoscope className="w-3.5 h-3.5 text-primary" />
                Physician-Guided Science
              </span>
              <span className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-primary" />
                Privacy-First Design
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                Clinical-Grade Support
              </span>
            </div>
          </div>

          {/* Right — illustrated card */}
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-sm">
              {/* Main card */}
              <div className="bg-white rounded-3xl shadow-chat p-8 border border-gray-100">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Baby className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-dark text-sm">Baby Arya, 3 months</p>
                    <p className="text-xs text-gray-500">Formula-fed · 5.8 kg</p>
                  </div>
                </div>

                <div className="space-y-2 mb-5">
                  <div className="bg-primary/8 rounded-xl p-3 text-sm">
                    <p className="text-xs text-primary font-semibold mb-1">NutriGuide AI</p>
                    <p className="text-dark leading-relaxed text-xs">At 3 months, Arya should consume approximately <strong>150–180 ml</strong> per feeding, every 3–4 hours — about 5–6 feedings daily. This aligns with her 5.8 kg weight...</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3 text-right">
                    <p className="text-xs text-gray-500 font-medium mb-0.5">You</p>
                    <p className="text-dark text-xs">She seems hungry after 120ml. Is that okay?</p>
                  </div>
                  <div className="bg-primary/8 rounded-xl p-3 text-sm">
                    <p className="text-xs text-primary font-semibold mb-1">NutriGuide AI</p>
                    <p className="text-dark leading-relaxed text-xs">Growth spurts at 3 months are completely normal. Watch for her hunger cues and consider increasing by 15–30ml...</p>
                  </div>
                </div>

                {/* Input mock */}
                <div className="flex gap-2">
                  <div className="flex-1 bg-gray-50 rounded-lg px-3 py-2 text-xs text-gray-400 border border-gray-100">
                    Ask about infant nutrition...
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                    <ArrowRight className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-card px-3 py-2 flex items-center gap-2 border border-green-100">
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span className="text-xs font-semibold text-dark">Evidence-Based</span>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-card px-3 py-2 flex items-center gap-2 border border-primary/20">
                <Activity className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold text-dark">24/7 Available</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <a href="#problem" className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-400 hover:text-primary transition-colors">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </section>

      {/* ─── PROBLEM STATEMENT ─── */}
      <section id="problem" className="py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="reveal">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-6">The Gap Nobody Talks About</p>
            <h2 className="text-4xl md:text-5xl font-serif italic text-dark leading-tight mb-8">
              "The Consultation Ends.<br />
              <span className="text-primary">The Questions Continue."</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Parents leave the clinic with formula instructions but still need help with preparation timing, sterilization hygiene, feeding patterns, growth tracking, and warning signs. That gap between appointments is where anxiety lives — and where NutriGuide AI steps in with structured, 24/7 expert support.
            </p>
          </div>

          {/* Stats row */}
          <div className="reveal reveal-delay-2 grid grid-cols-3 gap-6 mt-16">
            {[
              { stat: '73%', label: 'of parents report anxiety about formula preparation' },
              { stat: '4.2 hrs', label: 'average wait for a nurse callback' },
              { stat: '0–24mo', label: 'the critical window we specialize in' },
            ].map((item, i) => (
              <div key={i} className="p-5 rounded-2xl bg-clinical border border-gray-100">
                <p className="text-3xl font-serif font-bold text-primary mb-1">{item.stat}</p>
                <p className="text-xs text-gray-500 leading-snug">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section id="features" className="py-20 px-6 bg-clinical">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 reveal">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">Core Features</p>
            <h2 className="text-4xl font-serif text-dark">Everything a new parent needs</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div
                key={i}
                className={`reveal reveal-delay-${i + 1} group p-8 bg-white rounded-2xl border border-gray-100 shadow-card hover:shadow-clinical hover:-translate-y-1 transition-all duration-300`}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── UI SHOWCASE ─── */}
      <section id="pediatricians" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 reveal">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">The Interface</p>
            <h2 className="text-4xl font-serif text-dark">The Interface of Care</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">Experience a tool designed for clarity, safety, and precision — built around the workflows parents and pediatricians actually use.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 reveal">
            {/* Infant Profile */}
            <div className="bg-clinical rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <Baby className="w-4 h-4 text-primary" />
                <h4 className="font-bold text-sm text-dark">Infant Profile</h4>
              </div>
              <div className="space-y-2.5">
                {['Name & DOB', 'Birth Weight', 'Formula Type', 'Pediatrician'].map((field, i) => (
                  <div key={i} className="h-9 bg-white rounded-lg flex items-center px-3">
                    <span className="text-xs text-gray-400">{field}</span>
                    <div className="ml-auto w-20 h-2.5 bg-gray-100 rounded-full" />
                  </div>
                ))}
              </div>
            </div>

            {/* Formula Checklist */}
            <div className="bg-clinical rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <ClipboardList className="w-4 h-4 text-primary" />
                <h4 className="font-bold text-sm text-dark">Formula Prep Checklist</h4>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Sterilize bottle (5 min boil)', done: true },
                  { label: 'Boil water, cool to 70°C', done: true },
                  { label: 'Add powder — 1 scoop per 30ml', done: false },
                  { label: 'Shake gently, test temperature', done: false },
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center border-2 flex-shrink-0 ${step.done ? 'border-primary bg-primary' : 'border-gray-300'}`}>
                      {step.done && <CheckCircle2 className="w-3 h-3 text-white" />}
                    </div>
                    <span className={`text-xs ${step.done ? 'text-gray-400 line-through' : 'text-dark'}`}>{step.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Warning Signs */}
            <div className="bg-red-50 rounded-2xl p-6 border border-red-100 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <h4 className="font-bold text-sm text-red-700">Warning Signs Tracker</h4>
              </div>
              <div className="space-y-2.5">
                {[
                  { label: 'Fewer than 6 wet diapers/day', level: 'high' },
                  { label: 'Refusing feeds for 4+ hours', level: 'high' },
                  { label: 'Projectile vomiting', level: 'urgent' },
                  { label: 'Unusual lethargy', level: 'high' },
                ].map((sign, i) => (
                  <div key={i} className={`flex items-center gap-2 p-2.5 rounded-lg text-xs ${sign.level === 'urgent' ? 'bg-red-100 text-red-800' : 'bg-white text-red-700'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${sign.level === 'urgent' ? 'bg-red-600 animate-pulse' : 'bg-red-400'}`} />
                    {sign.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Clinic Dashboard — spans 3 cols */}
            <div className="md:col-span-3 bg-dark rounded-2xl p-7 shadow-sm text-white">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <LayoutDashboard className="w-4 h-4 text-primary" />
                    <h4 className="font-bold text-sm">Clinic Dashboard</h4>
                  </div>
                  <p className="text-xs text-gray-400">Dedicated portal for Pediatricians to review patient feeding trends and flag concerns.</p>
                </div>
                <div className="flex items-center gap-2 text-xs bg-primary/20 text-primary px-3 py-1.5 rounded-lg">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  Live Sync
                </div>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {['Weight Trend', 'Feed Frequency', 'Growth Percentile', 'Alert Score'].map((metric, i) => (
                  <div key={i} className="bg-white/5 rounded-xl p-4 border border-white/8">
                    <p className="text-xs text-gray-400 mb-2">{metric}</p>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${[72, 88, 65, 45][i]}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TRUST ─── */}
      <section id="trust" className="py-20 px-6 bg-clinical">
        <div className="max-w-4xl mx-auto text-center">
          <div className="reveal">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-3xl font-serif text-dark mb-4">
              Built for Trust, Safety, and<br />Responsible Communication
            </h2>
            <p className="text-gray-500 leading-relaxed max-w-2xl mx-auto mb-10">
              NutriGuide AI is strictly educational. Our algorithms are built on peer-reviewed pediatric nutrition literature and verified clinical protocols. We prioritize data privacy with HIPAA-compliant standards and end-to-end encryption for all health data.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {trustBadges.map((badge, i) => (
                <div key={i} className="trust-badge flex items-center gap-2.5 bg-white rounded-xl px-5 py-3">
                  <span className="text-primary">{badge.icon}</span>
                  <span className="font-semibold text-sm text-dark">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="how-it-works" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 reveal">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">The Process</p>
            <h2 className="text-4xl font-serif text-dark">A Seamless Path to Better Care</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={i} className={`reveal reveal-delay-${i + 1} relative`}>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-primary/30 to-transparent z-0" />
                )}
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center font-bold text-lg font-serif">
                      {i + 1}
                    </div>
                    <div className="h-px flex-1 bg-gray-100" />
                  </div>
                  <h3 className="text-xl font-bold text-dark mb-3">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="faq" className="py-20 px-6 bg-clinical">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 reveal">
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">FAQ</p>
            <h2 className="text-4xl font-serif text-dark">Common Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="reveal group bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer px-6 py-5 font-semibold text-dark hover:text-primary transition-colors list-none">
                  {faq.q}
                  <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0 ml-3" />
                </summary>
                <div className="px-6 pb-5">
                  <p className="text-gray-600 text-sm leading-relaxed border-t border-gray-50 pt-4">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto bg-dark rounded-[40px] relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-primary/10 translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-white/5 -translate-x-1/2 translate-y-1/2 pointer-events-none" />

          <div className="relative z-10 text-center py-16 px-6">
            <div className="flex justify-center mb-6">
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-primary/30 border-2 border-dark flex items-center justify-center">
                    <Users className="w-3.5 h-3.5 text-primary" />
                  </div>
                ))}
              </div>
              <span className="ml-3 text-sm text-gray-300 self-center">Trusted by 12,000+ families</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-serif text-white mb-5 leading-tight">
              Give Parents Support Beyond<br />
              <span className="text-primary">the Clinic Visit</span>
            </h2>
            <p className="text-gray-300 mb-10 max-w-xl mx-auto leading-relaxed">
              NutriGuide AI helps families continue care with clarity, confidence, and better day-to-day feeding support — from the first latch to the first birthday and beyond.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={onStart}
                className="group flex items-center gap-2 bg-white text-dark px-8 py-3.5 rounded-xl font-bold hover:bg-primary hover:text-white transition-all shadow-lg"
              >
                Start Free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border border-white/20 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-white/10 transition-all">
                Talk to Our Team
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-clinical border-t border-gray-100 pt-16 pb-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-5 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Leaf className="w-4 h-4 text-white" strokeWidth={2.5} />
                </div>
                <span className="text-lg font-serif font-bold text-dark">NutriGuide <span className="text-primary">AI</span></span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed max-w-xs">
                © 2025 NutriGuide AI. Medical Disclaimer: This tool provides nutritional guidance and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult your pediatrician.
              </p>
            </div>

            {/* Links */}
            {[
              {
                title: 'Product',
                links: ['Features', 'How It Works', 'Pricing', 'Changelog'],
              },
              {
                title: 'Medical',
                links: ['Clinical Guidelines', 'Research', 'Pediatricians', 'Safety'],
              },
              {
                title: 'Legal',
                links: ['Privacy Policy', 'Terms of Service', 'HIPAA Notice', 'Cookie Policy'],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-bold text-xs uppercase tracking-widest text-dark mb-5">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-gray-500 hover:text-primary transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
            <span>Built with care for parents, by clinicians and engineers.</span>
            <div className="flex gap-5">
              {['Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                <a key={social} href="#" className="hover:text-primary transition-colors">{social}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
