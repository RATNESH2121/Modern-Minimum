import React, { useState } from 'react';
import { FAQItem } from '../types';
import { Plus, Minus } from 'lucide-react';

const FAQS: FAQItem[] = [
  {
    question: "Do you offer EMI or flexible payment options?",
    answer: "Yes, we believe quality dental care should be accessible. We offer 0% interest EMI options for major treatments and accept all major credit cards, UPI, and insurance plans."
  },
  {
    question: "Will the treatment be painful?",
    answer: "We specialize in 'Pain-Free Dentistry'. Using advanced numbing gels and computer-controlled anesthesia, most of our patients say they didn't feel a thing!"
  },
  {
    question: "How long do appointments usually take?",
    answer: "We value your time. Most check-ups are done in 30 minutes. For procedures, we give you a precise time estimate beforehand so you can plan your day."
  },
  {
    question: "Are there any hidden charges?",
    answer: "Absolutely not. We believe in complete transparency. You will receive a detailed cost breakdown before we start any procedure. No surprises."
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