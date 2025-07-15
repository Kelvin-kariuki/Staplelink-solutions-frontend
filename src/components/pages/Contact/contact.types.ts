import type { LucideIcon } from "lucide-react";


export interface ContactInfoItem {
  icon: LucideIcon;
  title: string;
  details: string;
  action: string;
}

export interface ContactInfoProps {
  contactInfo?: ContactInfoItem[];
  whatsappNumber?: string;
  whatsappMessage?: string;
}

export interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormProps {
  onSubmit?: (formData: FormData) => void;
  title?: string;
}