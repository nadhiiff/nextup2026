export interface TimelineItem {
  date: string;
  title: string;
  description: string;
  side: "left" | "right";
}

export interface Category {
  title: string;
  description: string;
  iconSrc?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ContactItem {
  label: string;
  value: string;
  iconSrc?: string;
}

export interface Reason {
  icon: string;
  title: string;
  description: string;
}
