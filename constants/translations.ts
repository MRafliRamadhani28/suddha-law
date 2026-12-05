// constants/translations.ts
// All UI-only strings (hardcoded in components) in Indonesian and English.
// Data-driven content (descriptions, paragraphs) lives as *En fields in data.ts.

export type Lang = "id" | "en";

export const t = {
  nav: {
    home:       { id: "Beranda",      en: "Home" },
    about:      { id: "Tentang Kami", en: "About Us" },
    commitment: { id: "Komitmen",     en: "Commitment" },
    practices:  { id: "Bidang Jasa",  en: "Practice Areas" },
    services:   { id: "Layanan",      en: "Services" },
    contact:    { id: "Kontak",       en: "Contact" },
    cta:           { id: "Konsultasi",        en: "Consultation" },
    ctaMobile:     { id: "Konsultasi Sekarang", en: "Consult Now" },
    testimonials:  { id: "Testimoni",          en: "Testimonials" },
    team:          { id: "Tim Kami",           en: "Our Team" },
    faq:           { id: "FAQ",                en: "FAQ" },
  },

  hero: {
    partner:   { id: "Suddha — Your Partner", en: "Suddha — Your Partner" },
    ctaPrimary:{ id: "Konsultasi Sekarang",   en: "Consult Now" },
    ctaSecondary: { id: "Lihat Layanan Kami", en: "View Our Services" },
  },

  about: {
    sectionLabel:  { id: "01 — Tentang Kami", en: "01 — About Us" },
    heading:       { id: "Mitra Hukum Terpercaya", en: "Your Trusted Legal Partner" },
    headingSince:  { id: "Sejak 2020",          en: "Since 2020" },
    legalityTitle: { id: "Legalitas Perusahaan",    en: "Company Legality" },
    legalityHeading: { id: "Terdaftar Resmi di Kemenkumham RI", en: "Officially Registered at the Ministry of Law & Human Rights" },
    labelAhu:      { id: "Nomor AHU",        en: "AHU Number" },
    labelNib:      { id: "NIB",              en: "NIB" },
    labelDate:     { id: "Tanggal Terdaftar",en: "Registration Date" },
  },

  commitment: {
    sectionLabel: { id: "02 — Komitmen Kami", en: "02 — Our Commitment" },
    heading:      { id: "Mengapa Memilih",    en: "Why Choose" },
    subHeading:   {
      id: "Kami berkomitmen untuk memberikan jasa hukum yang dapat diandalkan, fokus terhadap industri, dengan biaya yang efisien bagi klien.",
      en: "We are committed to delivering reliable legal services, industry-focused expertise, and cost-efficient solutions for our clients.",
    },
    cta: { id: "Jadwalkan Konsultasi", en: "Schedule a Consultation" },
    photoLabel: { id: "Tim Kami Beraksi", en: "Our Team in Action" },
    photoHeading: { id: "Berbagi Ilmu Setiap Bulannya", en: "Knowledge Sharing Every Month" },
    photoCaption: { id: "Suddha's Review — mengasah kemampuan untuk pelayanan hukum yang lebih baik.", en: "Suddha's Review — building sharper minds for better counsel." },
  },

  practices: {
    sectionLabel: { id: "03 — Bidang Jasa",  en: "03 — Practice Areas" },
    subHeading:   {
      id: "Kami memberikan layanan hukum komprehensif di berbagai bidang untuk memenuhi kebutuhan hukum Anda.",
      en: "We provide comprehensive legal services across multiple areas to meet all your legal needs.",
    },
    cta:     { id: "Lihat Detail",      en: "View Details" },
  },

  services: {
    sectionLabel: { id: "04 — Layanan",  en: "04 — Services" },
    subHeading:   {
      id: "Rangkaian layanan hukum spesifik yang kami tawarkan untuk mendukung kebutuhan bisnis dan personal Anda.",
      en: "A comprehensive suite of specific legal services we offer to support your business and personal needs.",
    },
    heading: { id: "Layanan", en: "Operational" },
    headingAccent: { id: "Operasional", en: "Services" },
    footnote: { id: "Semua layanan disesuaikan dengan kebutuhan spesifik klien. Hubungi kami untuk mendapatkan penawaran yang tepat sasaran.", en: "All services are tailored to each client\u2019s specific needs. Contact us to receive a targeted proposal." },
  },

  testimonials: {
    sectionLabel: { id: "05 — Testimoni",    en: "05 — Testimonials" },
    heading:      { id: "Apa Kata Klien",    en: "What Clients Say" },
    headingAccent:{ id: "Kami",             en: "About Us" },
    subHeading:   {
      id: "Kepercayaan klien adalah fondasi utama kami. Berikut pengalaman nyata mereka bersama SUDDHA.",
      en: "Client trust is our primary foundation. Here are their real experiences with SUDDHA.",
    },
    badge:        { id: "Klien Terverifikasi", en: "Verified Client" },
  },

  team: {
    sectionLabel:        { id: "06 — Tim Kami", en: "06 — Our Team" },
    heading:             { id: "Orang-orang di Balik", en: "The People Behind" },
    headingAccent:       { id: "SUDDHA",              en: "SUDDHA" },
    subHeading:          {
      id: "Tim profesional kami terdiri dari pengacara dan konsultan hukum berpengalaman dengan keahlian di berbagai bidang hukum.",
      en: "Our professional team comprises experienced lawyers and legal consultants with expertise across diverse areas of law.",
    },
    specializationLabel: { id: "Spesialisasi", en: "Specialisation" },
  },

  faq: {
    sectionLabel:  { id: "07 — FAQ", en: "07 — FAQ" },
    heading:       { id: "Pertanyaan yang",      en: "Frequently Asked" },
    headingAccent: { id: "Sering Ditanyakan",    en: "Questions" },
    subHeading:    {
      id: "Temukan jawaban atas pertanyaan umum tentang layanan dan proses hukum kami.",
      en: "Find answers to common questions about our services and legal processes.",
    },
    all:           { id: "Semua",              en: "All" },
    cta:           { id: "Masih ada pertanyaan lain?", en: "Still have more questions?" },
    ctaLabel:      { id: "Chat via WhatsApp",  en: "Chat via WhatsApp" },
  },

  contact: {
    sectionLabel:  { id: "08 — Kontak", en: "08 — Contact" },
    labelAddress:  { id: "Alamat",       en: "Address" },
    labelEmail:    { id: "Email",        en: "Email" },
    labelHours:    { id: "Jam Operasional", en: "Operating Hours" },
    ctaWhatsapp:   { id: "Chat WhatsApp",   en: "Chat on WhatsApp" },
    ctaEmail:      { id: "Kirim Email",     en: "Send Email" },
    intro: { id: "Ceritakan masalah Anda kepada kami. Konsultasi pertama gratis \u2014 kami siap membantu menemukan solusi terbaik.", en: "Tell us about your issue. First consultation is free \u2014 we are ready to help find the best solution." },
    infoTitle: { id: "Informasi Kontak", en: "Contact Information" },
    labelPhone: { id: "Telepon / WhatsApp", en: "Phone / WhatsApp" },
    labelCity: { id: "Kota", en: "City" },
    labelResponse: { id: "Respon Waktu", en: "Response Time" },
    responseHours: { id: "Jam", en: "Hours" },
    responseDays: { id: "Hari kerja", en: "Working days" },
  },

  footer: {
    tagline: {
      id: "Partner hukum yang berdedikasi untuk memberikan edukasi jernih dan solusi tepat sasaran.",
      en: "A dedicated legal partner committed to delivering clear guidance and targeted solutions.",
    },
    navTitle:       { id: "Navigasi",       en: "Navigation" },
    practicesTitle: { id: "Bidang Jasa",    en: "Practice Areas" },
    contactTitle:   { id: "Kontak",         en: "Contact" },
    rights:         { id: "Hak cipta dilindungi.", en: "All rights reserved." },
    registered:     {
      id: "Terdaftar pada Kemenkumham RI",
      en: "Registered at the Ministry of Law & Human Rights, RI",
    },
  },

  practiceDetail: {
    backLabel:    { id: "Kembali ke Beranda",   en: "Back to Home" },
    servicesTitle:{ id: "Layanan yang Kami Berikan", en: "Services We Provide" },
    contactTitle: { id: "Hubungi Kami",         en: "Contact Us" },
    contactCta:   { id: "Konsultasi via WhatsApp", en: "Consult via WhatsApp" },
    relatedTitle: { id: "Bidang Jasa Lainnya",  en: "Other Practice Areas" },
    prev:         { id: "Sebelumnya",           en: "Previous" },
    next:         { id: "Berikutnya",           en: "Next" },
    eyebrow: { id: "Bidang Jasa Hukum", en: "Practice Area" },
    aboutLabel: { id: "Tentang Layanan Ini", en: "About This Service" },
    aboutHeading: { id: "Solusi Hukum", en: "Trusted" },
    aboutHeadingAccent: { id: "Terpercaya", en: "Legal Solutions" },
    offerHeading: { id: "Apa yang Kami", en: "What We" },
    offerHeadingAccent: { id: "Tawarkan", en: "Offer" },
    ctaEmail: { id: "Kirim Email", en: "Send Email" },
    exploreOther: { id: "Jelajahi bidang jasa hukum lainnya", en: "Explore our other practice areas" },
  },

  teamDetail: {
    backLabel:          { id: "Kembali ke Beranda",       en: "Back to Home" },
    specializationLabel:{ id: "Spesialisasi",             en: "Specialisation" },
    bioLabel:           { id: "Profil Profesional",       en: "Professional Profile" },
    contactCta:         { id: "Konsultasi via WhatsApp",  en: "Consult via WhatsApp" },
    contactTitle:       { id: "Hubungi Kami",             en: "Contact Us" },
    otherTeamTitle:     { id: "Tim Lainnya",              en: "Other Team Members" },
    prev:               { id: "Sebelumnya",               en: "Previous" },
    next:               { id: "Berikutnya",               en: "Next" },
    viewProfile:        { id: "Lihat Profil",             en: "View Profile" },
    eyebrow: { id: "Anggota Tim", en: "Team Member" },
    expertiseHeading: { id: "Bidang", en: "Areas of" },
    expertiseHeadingAccent: { id: "Keahlian", en: "Expertise" },
    aboutHeading: { id: "Tentang", en: "About" },
    ctaEmail: { id: "Kirim Email", en: "Send Email" },
    exploreOther: { id: "Kenali anggota tim kami lainnya", en: "Meet our other team members" },
  },
} as const;

export function tx(key: { id: string; en: string }, lang: Lang): string {
  return key[lang];
}
