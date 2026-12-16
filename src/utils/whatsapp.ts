export const PRIMARY_PHONE = '+91 9284072718';
export const SECONDARY_PHONE = '+91 8237370063';
export const PRIMARY_WHATSAPP_NUMBER = '919284072718';

export const RESTAURANT_OS_PHONE = '+91 9022241719';
export const RESTAURANT_OS_WHATSAPP_NUMBER = '919022241719';

/**
 * Generates an encoded WhatsApp wa.me direct link
 */
export function getWhatsAppUrl(
  message: string,
  phoneNumber: string = PRIMARY_WHATSAPP_NUMBER
): string {
  const cleanNumber = phoneNumber.replace(/[^0-9]/g, '');
  const encodedText = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
}

/**
 * Generates an encoded WhatsApp wa.me link specifically for Pehchaan Restaurant OS (+91 9022241719)
 */
export function getRestaurantOSWhatsAppUrl(message: string): string {
  return getWhatsAppUrl(message, RESTAURANT_OS_WHATSAPP_NUMBER);
}

export const COMMON_MESSAGES = {
  heroTalk: "Hello Pehchaan Digital! I visited your website and would like to discuss digital solutions for my business.",
  getStarted: "Hello Pehchaan Digital! I visited your website and want to explore growing my business online.",
  customQuote: "Hello Pehchaan Digital! I have a custom requirement for my business. I would like to discuss a personalized digital solution.",
  restaurantOSDemo: "Hello Pehchaan Digital! I want to get a live demo of Pehchaan Restaurant OS for my restaurant/cafe. Please share demo details.",
};

export const WHATSAPP_MESSAGES = {
  TALK_TO_TEAM: COMMON_MESSAGES.heroTalk,
  GET_STARTED: COMMON_MESSAGES.getStarted,
  CUSTOM_QUOTE: COMMON_MESSAGES.customQuote,
  RESTAURANT_OS_DEMO: COMMON_MESSAGES.restaurantOSDemo,
};

export interface ContactFormData {
  fullName: string;
  businessName: string;
  phone: string;
  email?: string;
  service: string;
  requirement: string;
}

export interface RestaurantOSDemoFormData {
  ownerName: string;
  restaurantName: string;
  phone: string;
  city: string;
  outletScale: string;
}

/**
 * Formats user enquiry into the exact WhatsApp message template
 */
export function buildContactEnquiryMessage(data: ContactFormData): string {
  const lines = [
    "Hello Pehchaan Digital!",
    "",
    "I would like to enquire about your services.",
    "",
    `Name: ${data.fullName.trim()}`,
    `Business: ${data.businessName.trim()}`,
    `Phone: +91 ${data.phone.replace(/^(\+91|91)/, '').trim()}`,
    `Email: ${data.email && data.email.trim() ? data.email.trim() : 'Not provided'}`,
    `Service: ${data.service.trim()}`,
    "",
    "My Requirement:",
    data.requirement && data.requirement.trim() ? data.requirement.trim() : "Let's discuss my digital goals on WhatsApp.",
    "",
    "Please contact me to discuss further.",
    "",
    "Thank you!"
  ];

  return lines.join("\n");
}

/**
 * Formats a structured Pehchaan Restaurant OS Demo enquiry into a ready-to-send WhatsApp message
 */
export function buildRestaurantOSDemoMessage(data: RestaurantOSDemoFormData): string {
  const lines = [
    "Hello Pehchaan Digital Team!",
    "",
    "I want to book a Live Demo for *Pehchaan Restaurant OS*.",
    "",
    `Name: ${data.ownerName.trim()}`,
    `Restaurant / Cafe: ${data.restaurantName.trim()}`,
    `WhatsApp / Mobile: +91 ${data.phone.replace(/^(\+91|91)/, '').trim()}`,
    `City: ${data.city.trim() || 'Not specified'}`,
    `Setup Scale: ${data.outletScale}`,
    "",
    "Please schedule my live demo and share pricing details.",
    "",
    "Thank you!"
  ];

  return lines.join("\n");
}
