export interface LeadFormData {
  name: string;
  whatsapp: string;
  email: string;
  device: string;
  plan: string;
}

export interface PlanItem {
  id: string;
  name: string;
  period: string;
  price: string;
  monthlyEquivalent?: string;
  popular?: boolean;
  savingsBadge?: string;
  features: string[];
  ctaText: string;
  whatsappMessage: string;
}

export interface ChannelCategory {
  id: string;
  name: string;
  iconName: string;
  channels: {
    name: string;
    logo: string;
    quality: string;
    category: string;
    isLive?: boolean;
  }[];
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  state: string;
  avatar: string;
  stars: number;
  date: string;
  comment: string;
  device: string;
  verified: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface DeviceGuideItem {
  id: string;
  name: string;
  icon: string;
  apps: string[];
  steps: string[];
}

declare global {
  interface Window {
    trackCtaClick?: (ctaName: string, value?: string) => void;
  }
}
