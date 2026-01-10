import React, { useState } from 'react';
import { X, Calendar, Check, User, Clock, ChevronRight, ChevronLeft } from 'lucide-react';
import { Button } from './ui/Button';
import { AppointmentStep } from '../types';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AppointmentModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<AppointmentStep>(AppointmentStep.SERVICE_SELECTION);
  const [selectedService, setSelectedService] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');

  if (!isOpen) return null;

  const handleNext = () => {
    if (step < AppointmentStep.CONFIRMATION) {
      setStep(step + 1);
    } else {
        // Close and reset after confirmation
        onClose();
        setTimeout(() => setStep(AppointmentStep.SERVICE_SELECTION), 500);
    }
  };

  const handleBack = () => {
    if (step > AppointmentStep.SERVICE_SELECTION) {
      setStep(step - 1);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case AppointmentStep.SERVICE_SELECTION:
        return (
          <div className="space-y-4 animate-fade-in">
            <h3 className="text-xl font-bold text-slate-900 mb-4">What brings you in?</h3>
            {['General Checkup', 'Cleaning & Polishing', 'Whitening', 'Emergency Pain'].map((svc) => (
              <button
                key={svc}
                onClick={() => setSelectedService(svc)}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all flex justify-between items-center ${
                  selectedService === svc 
                    ? 'border-cyan-500 bg-cyan-50 text-cyan-900' 
                    : 'border-slate-100 hover:border-cyan-200 text-slate-600'
                }`}
              >
                <span className="font-medium">{svc}</span>
                {selectedService === svc && <Check className="text-cyan-600" size={20} />}
              </button>
            ))}
          </div>
        );
      
      case AppointmentStep.DATE_TIME:
        return (
          <div className="space-y-6 animate-fade-in">
             <div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Select a Date</h3>
                <div className="grid grid-cols-3 gap-2">
                    {['Today', 'Tomorrow', 'Oct 24'].map((date) => (
                        <button 
                            key={date}
                            onClick={() => setSelectedDate(date)}
                            className={`p-3 rounded-lg text-sm font-medium border ${
                                selectedDate === date ? 'bg-slate-900 text-white border-slate-900' : 'border-slate-200 text-slate-600'
                            }`}
                        >
                            {date}
                        </button>
                    ))}
                </div>
             </div>
             <div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Available Times</h3>
                <div className="grid grid-cols-2 gap-3">
                    {['09:00 AM', '11:30 AM', '02:00 PM', '04:15 PM'].map((time) => (
                         <button 
                         key={time}
                         onClick={() => setSelectedTime(time)}
                         className={`p-3 rounded-lg text-sm font-medium border flex items-center justify-center gap-2 ${
                             selectedTime === time ? 'bg-cyan-100 text-cyan-900 border-cyan-300' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                         }`}
                     >
                         <Clock size={16} /> {time}
                     </button>
                    ))}
                </div>
             </div>
          </div>
        );

      case AppointmentStep.DETAILS:
        return (
          <div className="space-y-4 animate-fade-in">
             <h3 className="text-xl font-bold text-slate-900 mb-4">Your Details</h3>
             <div className="space-y-3">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <div className="relative">
                        <User className="absolute left-3 top-3 text-slate-400" size={18} />
                        <input type="text" className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                    <input type="email" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all" placeholder="(555) 000-0000" />
                </div>
             </div>
          </div>
        );

      case AppointmentStep.CONFIRMATION:
        return (
            <div className="text-center py-8 animate-fade-in">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Booking Confirmed!</h3>
                <p className="text-slate-600 mb-6">
                    You are all set for <span className="font-semibold text-slate-900">{selectedService}</span> on {selectedDate} at {selectedTime}.
                </p>
                <p className="text-sm text-slate-400">A confirmation email has been sent to you.</p>
            </div>
        )
    }
  };

  const getStepTitle = () => {
    switch(step) {
        case 1: return "Select Service";
        case 2: return "Choose Time";
        case 3: return "Patient Info";
        case 4: return "Confirmed";
        default: return "";
    }
  }

  const isNextDisabled = () => {
      if (step === 1 && !selectedService) return true;
      if (step === 2 && (!selectedDate || !selectedTime)) return true;
      return false;
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
          <div>
            <p className="text-xs font-bold text-cyan-600 uppercase tracking-wider">Step {step} of 4</p>
            <h2 className="text-lg font-bold text-slate-900">{getStepTitle()}</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
            <X size={20} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-slate-100">
            <div 
                className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-500 ease-out"
                style={{ width: `${(step / 4) * 100}%` }}
            />
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto">
          {renderStepContent()}
        </div>

        {/* Footer */}
        {step !== AppointmentStep.CONFIRMATION ? (
            <div className="p-6 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-4">
                <Button 
                    variant="ghost" 
                    onClick={handleBack} 
                    disabled={step === 1}
                    className={step === 1 ? 'invisible' : ''}
                >
                    <ChevronLeft size={18} className="mr-1" /> Back
                </Button>
                <Button 
                    variant="primary" 
                    onClick={handleNext}
                    disabled={isNextDisabled()}
                    className="flex-1"
                >
                    {step === AppointmentStep.DETAILS ? 'Confirm Booking' : 'Continue'} 
                    <ChevronRight size={18} className="ml-1" />
                </Button>
            </div>
        ) : (
            <div className="p-6 border-t border-slate-100 bg-slate-50">
                <Button variant="gradient" fullWidth onClick={handleNext}>
                    Done
                </Button>
            </div>
        )}
      </div>
    </div>
  );
};