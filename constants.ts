import { Service, Testimonial, FAQItem, GalleryItem } from './types';

export const COMPANY_INFO = {
  name: "Somya Dental Clinic & Implant Center",
  address: "Shop No, 2240, Mariwala Town, Shanti Nagar, Sector 13, Chandigarh, 160101",
  phone: "079018 33188",
  whatsapp: "079018 33188",
  email: "contact@somyadental.com",
  doctor: "Dr. Shweta Sharma",
  doctorQual: "BDS (MIDA)",
  doctorImage: "/img/23.png", // Assumes doctor.jpg is placed in the project root
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.207863750537!2d76.840!3d30.710!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f9366116499d7%3A0x6b80145607599026!2sChandigarh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
};

export const NAVIGATION = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Smile Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'xray',
    title: 'Dental & Oral X-ray',
    description: 'Accurate digital imaging helps us diagnose cavities, infections, bone loss, and other dental issues early.',
    details: ['Clear X-rays allow precise treatment planning and better outcomes.'],
    icon: 'ScanLine'
  },
  {
    id: 'ortho',
    title: 'Dentofacial Orthopedics',
    description: 'Corrects jaw alignment and facial structure issues in growing children and adults.',
    details: ['Helpful for: crowded teeth, bite correction, jaw irregularities.'],
    icon: 'Smile'
  },
  {
    id: 'laser',
    title: 'Laser Dentistry',
    description: 'A modern approach for painless and quick procedures.',
    details: [
      'Used for: gum reshaping, treating sensitivity, infection control.',
      'Benefits: no bleeding, faster healing, minimal discomfort.'
    ],
    icon: 'Zap'
  },
  {
    id: 'prosthetics',
    title: 'Maxillofacial Prosthetics',
    description: 'Rehabilitation for patients with facial defects due to injury, surgery, or birth conditions.',
    details: ['Restores both function and appearance using custom prosthetics.'],
    icon: 'UserPlus'
  },
  {
    id: 'rct',
    title: 'RCT (Root Canal Treatment)',
    description: 'Saves infected or painful teeth by cleaning and restoring the root system.',
    details: ['Pain-free procedure using modern tools.', 'Completed in one or two visits.'],
    icon: 'Activity'
  },
  {
    id: 'implant',
    title: 'Dental Implant Fixing',
    description: 'Permanent replacement for missing teeth. Strong, stable, and natural-looking.',
    details: ['Improves chewing ability, facial aesthetics, and confidence.'],
    icon: 'Anchor'
  },
  {
    id: 'gums',
    title: 'Bleeding Gums Treatment',
    description: 'Includes gum cleaning, laser therapy, and periodontal care.',
    details: ['Helps with swelling, bad breath, gum infections, and early-stage gum disease.'],
    icon: 'Droplets'
  },
  {
    id: 'surgery',
    title: 'Oral & Maxillofacial Surgery',
    description: 'Advanced surgical solutions for complex dental and facial issues.',
    details: ['Includes extractions, cyst removal, trauma care, and corrective jaw procedures.'],
    icon: 'Scissors'
  },
  {
    id: 'crowns',
    title: 'Ceramic Crowns & Bridges',
    description: 'Restore damaged or missing teeth with durable, natural-looking ceramic restorations.',
    details: ['Perfect for RCT-treated teeth, broken teeth, or replacing missing teeth.'],
    icon: 'Crown'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    text: "Dr. Shweta is patient, skilled, and gentle. My dental anxiety is finally gone.",
    author: "Patient Review",
    rating: 5
  },
  {
    id: 2,
    text: "Clean clinic, modern tools, and honest treatment suggestions.",
    author: "Regular Visitor",
    rating: 5
  },
  {
    id: 3,
    text: "Root canal was completely painless. Highly satisfied.",
    author: "Satisfied Patient",
    rating: 5
  },
  {
    id: 4,
    text: "Excellent implant work. Looks and feels like my real tooth.",
    author: "Implant Patient",
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do you handle emergency cases?",
    answer: "Yes, urgent cases are attended based on same-day availability."
  },
  {
    question: "Is laser dentistry safe?",
    answer: "Yes, it’s minimally invasive, safe, and promotes faster healing."
  },
  {
    question: "How long does an RCT take?",
    answer: "Usually 1–2 sittings depending on the tooth condition."
  },
  {
    question: "Are implants painful?",
    answer: "The procedure is done under anesthesia and is very comfortable."
  },
  {
    question: "Do you treat children?",
    answer: "Yes, we provide dental care for kids as well."
  }
];

export const GALLERY_IMAGES: GalleryItem[] = [
  {
    id: 1,
    src: "/img/19.jpg",
    caption: "Whitening: Noticeably brighter smile after a single session.",
    category: "Cosmetic"
  },
  {
    id: 2,
    src: "/img/7.jpg",
    caption: "Implant Fixing: Replaced missing tooth with a strong and natural-looking implant.",
    category: "Implants"
  },
  {
    id: 3,
    src: "/img/26.png",
    caption: "Ceramic Crown: Restored cracked tooth with a perfect shade match.",
    category: "Restoration"
  },
  {
    id: 4,
    src: "/img/1.jpg",
    caption: "RCT + Crown: Pain eliminated and function restored.",
    category: "Root Canal"
  }
];