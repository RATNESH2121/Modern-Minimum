import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  priceStart: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export enum AppointmentStep {
  SERVICE_SELECTION = 1,
  DATE_TIME = 2,
  DETAILS = 3,
  CONFIRMATION = 4,
}
