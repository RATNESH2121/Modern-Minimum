import React from 'react';
import { Button } from './ui/Button';
import { ArrowRight, ShieldCheck, Clock, Star, Phone } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick }) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
      {/* Background Decor - clean waves */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-[#f0f9ff] -skew-x-12 translate-x-1/4 -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-100/30 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Content */}
        <div className="space-y-8 text-center lg:text-left animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-cyan-100 text-cyan-800 text-sm font-bold shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            New Patients Welcome • Same-Day Emergency
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.15]">
            Your Best Smile <br />
            Starts <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">Here.</span>
          </h1>

          <p className="text-xl text-slate-600 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">
            Modern, pain-free dentistry for the whole family. We combine advanced technology with a gentle touch to keep you smiling.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <Button variant="gradient" size="lg" onClick={onBookClick} className="group shadow-cyan-200">
              Book Appointment
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="bg-white hover:bg-slate-50 border-slate-200">
              <Phone size={18} className="mr-2 text-slate-500" /> +91 99887 76655
            </Button>
          </div>

          <div className="mt-4 text-center lg:text-left">
            <p className="text-sm font-medium text-slate-500 flex items-center justify-center lg:justify-start gap-2">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              No forced treatments
              <span className="w-1 h-1 rounded-full bg-slate-300 mx-1"></span>
              Transparent pricing
            </p>
          </div>

          <div className="pt-8 flex items-center justify-center lg:justify-start gap-6 lg:gap-10 text-slate-500 text-sm font-semibold">
            <div className="flex items-center gap-2">
              <div className="bg-white p-1.5 rounded-full shadow-sm">
                <ShieldCheck className="w-5 h-5 text-cyan-500" />
              </div>
              In-Network Insurance
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-white p-1.5 rounded-full shadow-sm">
                <Clock className="w-5 h-5 text-cyan-500" />
              </div>
              Evening & Weekend Hours
            </div>
          </div>
        </div>

        {/* Hero Image / Visual */}
        <div className="relative lg:h-[650px] w-full hidden lg:block animate-fade-in" style={{ animationDelay: '0.2s' }}>
          {/* Abstract shape behind image */}
          <div className="absolute top-10 right-10 bottom-0 left-0 bg-gradient-to-b from-blue-50 to-white rounded-[60px] -z-10"></div>

          <img
            src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800&h=1000"
            alt="Dentist showing patient their smile in mirror"
            className="absolute inset-0 w-full h-full object-cover rounded-[40px] shadow-2xl border-8 border-white"
          />

          {/* Floating Badge - Patient Satisfaction */}
          <div className="absolute top-12 -left-12 bg-white p-5 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce" style={{ animationDuration: '4s' }}>
            <div className="flex -space-x-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="avatar" />
                </div>
              ))}
            </div>
            <div>
              <div className="flex text-yellow-400 gap-0.5 mb-1">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={12} fill="currentColor" />)}
              </div>
              <p className="text-xs font-bold text-slate-900">15k+ Happy Smiles</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};