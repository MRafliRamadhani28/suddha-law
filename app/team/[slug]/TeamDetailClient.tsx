"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Phone,
  GraduationCap,
  Briefcase,
  User,
  Mail,
  MapPin,
} from "lucide-react";
import { teamMembers, companyInfo, type TeamMember } from "@/constants/data";
import { useLanguage } from "@/lib/language-context";
import { t, tx } from "@/constants/translations";

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
}

interface Props {
  member: TeamMember;
  prevMember: TeamMember;
  nextMember: TeamMember;
}

export default function TeamDetailClient({
  member,
  prevMember,
  nextMember,
}: Readonly<Props>) {
  const { lang } = useLanguage();

  const title = lang === "en" ? member.titleEn : member.title;
  const education = lang === "en" ? member.educationEn : member.education;
  const specializations =
    lang === "en" ? member.specializationEn : member.specialization;
  const bio = lang === "en" ? member.bioEn : member.bio;

  // Split bio into paragraphs (separated by \n)
  const bioParagraphs = bio.split("\n").filter((p) => p.trim().length > 0);

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-suddha-blue via-suddha-teal to-suddha-blue pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-suddha-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-80 h-80 bg-suddha-gold/5 rounded-full blur-3xl" />
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />

        <div className="section-padding relative z-10">
          {/* Back button */}
          <Link
            href="/#team"
            className="inline-flex items-center gap-2 text-white/90 hover:text-suddha-gold text-sm font-medium transition-all duration-200 bg-white/10 hover:bg-white/15 px-4 py-2 rounded-lg mb-8 group w-fit border border-white/20"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            {tx(t.teamDetail.backLabel, lang)}
          </Link>

          <div className="max-w-4xl flex flex-col md:flex-row items-start gap-8">
            {/* Photo */}
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl ring-4 ring-suddha-gold/30 ring-offset-4 ring-offset-suddha-teal overflow-hidden bg-suddha-gold shrink-0 flex items-center justify-center shadow-2xl">
              {member.image ? (
                <Image
                  src={member.image}
                  alt={member.name}
                  width={160}
                  height={160}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <span className="text-suddha-blue font-bold font-display text-4xl">
                  {getInitials(member.name)}
                </span>
              )}
            </div>

            {/* Name & Title */}
            <div className="flex-1">
              <p className="text-suddha-gold text-xs tracking-[0.2em] uppercase font-semibold mb-2">
                {lang === "en" ? "Team Member" : "Anggota Tim"}
              </p>
              <h1 className="font-display font-bold text-white text-3xl md:text-4xl lg:text-5xl leading-tight mb-2">
                {member.name}
              </h1>
              <p className="text-suddha-gold/90 text-lg font-medium">
                {title}
              </p>

              {/* Education badge in hero */}
              <div className="flex items-center gap-2 mt-4 bg-white/10 rounded-lg px-4 py-2.5 w-fit border border-white/10">
                <GraduationCap
                  size={16}
                  className="text-suddha-gold shrink-0"
                />
                <span className="text-white/90 text-sm">{education}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Content */}
            <div className="lg:col-span-2">
              {/* Specialization */}
              <div className="mb-10">
                <p className="text-suddha-gold font-semibold text-sm mb-3">
                  {tx(t.teamDetail.specializationLabel, lang)}
                </p>
                <h2 className="font-display font-bold text-suddha-blue text-3xl md:text-4xl leading-tight mb-6">
                  {lang === "en" ? "Areas of" : "Bidang"}
                  <span className="italic text-suddha-gold">
                    {" "}
                    {lang === "en" ? "Expertise" : "Keahlian"}
                  </span>
                </h2>
                <div className="h-1 w-12 bg-suddha-gold mb-6" />
                <div className="flex flex-wrap gap-3">
                  {specializations.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-2 text-sm bg-suddha-blue/5 text-suddha-blue border border-suddha-blue/15 px-4 py-2 rounded-full font-medium"
                    >
                      <Briefcase size={14} className="text-suddha-gold" />
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bio */}
              <div className="mb-12">
                <p className="text-suddha-gold font-semibold text-sm mb-3">
                  {tx(t.teamDetail.bioLabel, lang)}
                </p>
                <h2 className="font-display font-bold text-suddha-blue text-3xl md:text-4xl leading-tight mb-6">
                  {lang === "en" ? "About" : "Tentang"}
                  <span className="italic text-suddha-gold">
                    {" "}
                    {member.name.split(",")[0]}
                  </span>
                </h2>
                <div className="h-1 w-12 bg-suddha-gold mb-6" />
                <div className="space-y-4">
                  {bioParagraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-gray-700 text-base leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="p-8 bg-gradient-to-br from-suddha-blue to-suddha-teal rounded-2xl text-white">
                <p className="font-display font-bold text-white text-xl mb-3">
                  {lang === "en"
                    ? `Interested in consulting with ${member.name.split(",")[0]}?`
                    : `Tertarik berkonsultasi dengan ${member.name.split(",")[0]}?`}
                </p>
                <p className="text-white/80 text-sm mb-6">
                  {lang === "en"
                    ? `The ${companyInfo.name} team is ready to assist you. First consultation is free and non-committal.`
                    : `Tim ${companyInfo.name} siap membantu Anda. Konsultasi pertama gratis dan tanpa komitmen.`}
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={`${companyInfo.contact.whatsapp}?text=${encodeURIComponent(
                      lang === "en"
                        ? `Hello ${companyInfo.name}, I would like to consult with ${member.name.split(",")[0]}`
                        : `Halo ${companyInfo.name}, saya ingin berkonsultasi dengan ${member.name.split(",")[0]}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary group"
                  >
                    <Phone size={16} />
                    {tx(t.teamDetail.contactCta, lang)}
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </a>
                  <a
                    href={`mailto:${companyInfo.contact.email}?subject=${encodeURIComponent(
                      lang === "en"
                        ? `Consultation with ${member.name}`
                        : `Konsultasi dengan ${member.name}`
                    )}`}
                    className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold px-6 py-3 rounded-full text-sm hover:bg-white/10 transition-all duration-200"
                  >
                    {lang === "en" ? "Send Email" : "Kirim Email"}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Contact card */}
                <div className="bg-suddha-blue text-white p-6 rounded-2xl">
                  <p className="text-suddha-gold text-xs tracking-widest uppercase font-bold mb-4">
                    {tx(t.teamDetail.contactTitle, lang)}
                  </p>
                  <h4 className="font-display font-bold text-lg mb-4">
                    {companyInfo.name}
                  </h4>
                  <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <Phone
                        size={14}
                        className="text-suddha-gold mt-0.5 shrink-0"
                      />
                      <a
                        href={companyInfo.contact.whatsapp}
                        className="text-white/90 hover:text-suddha-gold transition-colors"
                      >
                        {companyInfo.contact.phone}
                      </a>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail
                        size={14}
                        className="text-suddha-gold mt-0.5 shrink-0"
                      />
                      <a
                        href={`mailto:${companyInfo.contact.email}`}
                        className="text-white/90 hover:text-suddha-gold transition-colors"
                      >
                        {companyInfo.contact.email}
                      </a>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin
                        size={14}
                        className="text-suddha-gold mt-0.5 shrink-0"
                      />
                      <span className="text-white/90">
                        {companyInfo.contact.address}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Other team members */}
                <div className="bg-suddha-gray/50 p-6 rounded-2xl">
                  <p className="text-suddha-blue text-xs tracking-widest uppercase font-bold mb-4">
                    {tx(t.teamDetail.otherTeamTitle, lang)}
                  </p>
                  <div className="space-y-2">
                    {teamMembers
                      .filter((m) => m.slug !== member.slug)
                      .map((m) => (
                        <Link
                          key={m.slug}
                          href={`/team/${m.slug}`}
                          className="flex items-center gap-3 p-3 hover:bg-white rounded-xl transition-all duration-200 group"
                        >
                          <div className="w-9 h-9 bg-suddha-gold/15 rounded-full flex items-center justify-center shrink-0 overflow-hidden">
                            {m.image ? (
                              <Image
                                src={m.image}
                                alt={m.name}
                                width={36}
                                height={36}
                                className="w-full h-full object-cover object-top"
                              />
                            ) : (
                              <span className="text-suddha-blue font-bold text-xs">
                                {getInitials(m.name)}
                              </span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="text-gray-700 group-hover:text-suddha-blue text-sm font-medium transition-colors block truncate">
                              {m.name.split(",")[0]}
                            </span>
                            <span className="text-gray-400 text-xs">
                              {lang === "en" ? m.titleEn : m.title}
                            </span>
                          </div>
                          <ArrowRight
                            size={12}
                            className="text-gray-400 group-hover:text-suddha-gold group-hover:translate-x-1 transition-all shrink-0"
                          />
                        </Link>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Next / Prev navigation */}
      <section className="bg-suddha-gray/50 py-12">
        <div className="section-padding">
          <p className="text-center text-gray-600 text-sm mb-8">
            {lang === "en"
              ? "Meet our other team members"
              : "Kenali anggota tim kami lainnya"}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href={`/team/${prevMember.slug}`}
              className="group p-6 bg-white hover:bg-suddha-blue transition-all duration-300 rounded-xl border border-gray-100 hover:border-suddha-blue"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-suddha-gold/10 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-white/10 transition-colors">
                  <ArrowLeft
                    size={16}
                    className="text-suddha-gold group-hover:translate-x-[-2px] transition-transform"
                  />
                </div>
                <div>
                  <span className="text-suddha-gold text-xs tracking-widest uppercase font-semibold block mb-1">
                    {tx(t.teamDetail.prev, lang)}
                  </span>
                  <span className="font-display font-bold text-suddha-blue group-hover:text-white transition-colors text-lg">
                    {prevMember.name.split(",")[0]}
                  </span>
                </div>
              </div>
            </Link>
            <Link
              href={`/team/${nextMember.slug}`}
              className="group p-6 bg-white hover:bg-suddha-blue transition-all duration-300 rounded-xl border border-gray-100 hover:border-suddha-blue"
            >
              <div className="flex items-center gap-3 justify-end text-right">
                <div>
                  <span className="text-suddha-gold text-xs tracking-widest uppercase font-semibold block mb-1">
                    {tx(t.teamDetail.next, lang)}
                  </span>
                  <span className="font-display font-bold text-suddha-blue group-hover:text-white transition-colors text-lg">
                    {nextMember.name.split(",")[0]}
                  </span>
                </div>
                <div className="w-10 h-10 bg-suddha-gold/10 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-white/10 transition-colors">
                  <ArrowRight
                    size={16}
                    className="text-suddha-gold group-hover:translate-x-[2px] transition-transform"
                  />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
