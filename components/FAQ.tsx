import React, { useState } from 'react';
import { FAQItem } from '../types';
import { Plus, Minus } from 'lucide-react';

const FAQS: FAQItem[] = [
  {
    question: "Do you accept dental insurance?",
    answer: "Yes! We work with most major insurance providers including Delta Dental, MetLife, Cigna, and Aetna. Our team handles all the paperwork for you."
  },
  {
    question: "How long does a typical checkup take?",
    answer: "A standard comprehensive exam and cleaning takes about 45-60 minutes. We value your time and pride ourselves on running exactly on schedule."
  },
  {
    question: "Is the teeth whitening process painful?",
    answer: "Not at all. Our new LaserTech system includes a desensitizing agent that ensures 99% of patients experience zero sensitivity during or after the treatment."
  },
  {
    question: "Do you offer sedation dentistry?",
    answer: "Absolutely. We offer various levels of sedation from nitrous oxide (laughing gas) to oral sedation for anxious patients. Your comfort is our top priority."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Common Questions</h2>
          <p className="text-slate-600">Everything you need to know about your visit.</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx} 
                className={`border rounded-2xl transition-all duration-300 ${isOpen ? 'border-cyan-200 bg-cyan-50/30' : 'border-slate-200 hover:border-slate-300'}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className={`text-lg font-semibold ${isOpen ? 'text-cyan-900' : 'text-slate-800'}`}>
                    {faq.question}
                  </span>
                  <span className={`ml-4 p-1 rounded-full ${isOpen ? 'bg-cyan-100 text-cyan-600' : 'bg-slate-100 text-slate-500'}`}>
                    {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                  </span>
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="p-6 pt-0 text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};