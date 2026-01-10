import React from 'react';
import { Card } from './ui/Card';
import { ServiceItem } from '../types';
import { Sparkles, Scan, Smile, Syringe, HeartPulse, Stethoscope, ArrowRight } from 'lucide-react';

const SERVICES: ServiceItem[] = [
  {
    id: '1',
    title: 'General Hygiene',
    description: 'Comprehensive cleanings, exams, and preventative care to keep your natural teeth healthy for life.',
    icon: Sparkles,
    priceStart: '$150'
  },
  {
    id: '2',
    title: 'Cosmetic Dentistry',
    description: 'Veneers, bonding, and smile makeovers designed to give you the confidence you deserve.',
    icon: Smile,
    priceStart: '$500'
  },
  {
    id: '3',
    title: 'Teeth Whitening',
    description: 'Professional in-office whitening and take-home kits for immediate, brilliant results.',
    icon: Scan,
    priceStart: '$300'
  },
  {
    id: '4',
    title: 'Dental Implants',
    description: 'The gold standard for tooth replacement. Restore function and aesthetics permanently.',
    icon: Syringe,
    priceStart: '$1,200'
  },
  {
    id: '5',
    title: 'Emergency Care',
    description: 'Same-day appointments for toothaches, chips, or accidents. Relief is a phone call away.',
    icon: HeartPulse,
    priceStart: '$100'
  },
  {
    id: '6',
    title: 'Orthodontics',
    description: 'Clear aligners and traditional options to straighten teeth at any age.',
    icon: Stethoscope,
    priceStart: '$2,500'
  },
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
                <h2 className="text-sm font-bold tracking-wide text-cyan-600 uppercase mb-3">Our Services</h2>
                <h3 className="text-3xl lg:text-4xl font-bold text-slate-900">Comprehensive Dental Care</h3>
                <p className="text-slate-600 text-lg mt-4">
                    From routine checkups to complex reconstructions, we handle it all under one roof.
                </p>
            </div>
            <button className="text-cyan-700 font-bold flex items-center gap-2 hover:gap-4 transition-all">
                View Full Price List <ArrowRight size={20} />
            </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <Card key={service.id} hoverEffect className="group relative overflow-hidden bg-white border-slate-100">
              <div className="relative z-10">
                <div className="w-14 h-14 bg-cyan-50 rounded-full flex items-center justify-center mb-6 group-hover:bg-cyan-500 transition-colors duration-300">
                  <service.icon className="w-6 h-6 text-cyan-600 group-hover:text-white transition-colors duration-300" />
                </div>
                
                <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                <p className="text-slate-500 mb-6 leading-relaxed text-sm">
                  {service.description}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <span className="text-xs font-bold px-3 py-1 bg-slate-100 rounded-full text-slate-600">From {service.priceStart}</span>
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-cyan-50 group-hover:text-cyan-600 transition-all">
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};