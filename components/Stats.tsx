import React from 'react';
import { Card } from './ui/Card';
import { StatItem } from '../types';

const STATS: StatItem[] = [
  { id: '1', value: '15+', label: 'Years Experience' },
  { id: '2', value: '12k', label: 'Implants Placed' },
  { id: '3', value: '5k+', label: 'Smile Makeovers' },
  { id: '4', value: '24/7', label: 'Emergency Care' },
];

export const Stats: React.FC = () => {
  return (
    <section id="stats" className="py-16 bg-white relative -mt-10 lg:-mt-20 z-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <Card key={stat.id} className="text-center group border-slate-100 hover:border-cyan-200 bg-white shadow-lg shadow-slate-200/50">
              <h3 className="text-4xl lg:text-5xl font-extrabold text-cyan-600 mb-2 group-hover:scale-105 transition-transform duration-300">
                {stat.value}
              </h3>
              <p className="text-slate-600 font-bold uppercase tracking-wider text-xs">{stat.label}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};