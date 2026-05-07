import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { teamMembers } from "@/constants/data";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TeamDetailClient from "./TeamDetailClient";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return teamMembers.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const member = teamMembers.find((m) => m.slug === slug);
  if (!member) return { title: "Not Found" };
  return {
    title: `${member.name} | SUDDHA Law Office`,
    description: `${member.titleEn} at SUDDHA Law Office — ${member.bioEn.slice(0, 160)}`,
  };
}

export default async function TeamDetailPage({ params }: Readonly<Props>) {
  const { slug } = await params;
  const member = teamMembers.find((m) => m.slug === slug);
  if (!member) notFound();

  const currentIndex = teamMembers.findIndex((m) => m.slug === slug);
  const nextMember = teamMembers[(currentIndex + 1) % teamMembers.length];
  const prevMember = teamMembers[(currentIndex - 1 + teamMembers.length) % teamMembers.length];

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <TeamDetailClient
          member={member}
          prevMember={prevMember}
          nextMember={nextMember}
        />
      </main>
      <Footer />
    </>
  );
}
