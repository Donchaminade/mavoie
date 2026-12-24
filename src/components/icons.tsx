import {
  Atom,
  BookOpen,
  Briefcase,
  Building2,
  Code,
  Cog,
  GraduationCap,
  HeartPulse,
  Landmark,
  Laptop,
  Map,
  Mic,
  Palette,
  Rocket,
  Scale,
  School,
  Sun,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export const SW = 1.75;

const sectorIcons: Record<string, LucideIcon> = {
  Design: Palette,
  Droit: Scale,
  Entrepreneuriat: Rocket,
  Finance: Landmark,
  Ingénierie: Cog,
  Médias: Mic,
  "Métiers techniques": Wrench,
  Numérique: Code,
  STIM: Atom,
  Santé: HeartPulse,
  Territoire: Map,
  Éducation: BookOpen,
  "Énergies renouvelables": Sun,
};

export function sectorIcon(sector: string): LucideIcon {
  return sectorIcons[sector] ?? Briefcase;
}

const formationIcons: Record<string, LucideIcon> = {
  "Lycée technique": School,
  Université: GraduationCap,
  "Grande école": Building2,
  "Formation professionnelle": Wrench,
  "En ligne certifiante": Laptop,
};

export function formationIcon(kind: string): LucideIcon {
  return formationIcons[kind] ?? GraduationCap;
}

export function SectionTitle({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <h2 className="section-title">
      <Icon size={20} strokeWidth={SW} aria-hidden="true" />
      <span>{children}</span>
    </h2>
  );
}

export function CardTitle({ icon: Icon, children }: { icon: LucideIcon; children: React.ReactNode }) {
  return (
    <h2 className="card-title">
      <Icon size={18} strokeWidth={SW} aria-hidden="true" />
      <span>{children}</span>
    </h2>
  );
}
