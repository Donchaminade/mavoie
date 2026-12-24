export type Riasec = "R" | "I" | "A" | "S" | "E" | "C";

export type ProfileName =
  | "Technique"
  | "Analytique"
  | "Créative"
  | "Sociale"
  | "Leader"
  | "Entrepreneure"
  | "Organisatrice";

export type TalentKey =
  | "parole"
  | "logique"
  | "initiative"
  | "creation"
  | "soin"
  | "terrain"
  | "methode";

export type QuizGoal = "discover" | "studies" | "career" | "venture";

export type Career = {
  id: string;
  title: string;
  sector: string;
  riasec: Riasec[];
  interests: string[];
  talents: TalentKey[];
  diploma: string;
  diplomaLevel: "brevet" | "bac" | "bac+2" | "bac+3" | "bac+5" | "doctorat";
  studyDuration: string;
  studyMonths: number;
  summary: string;
  dailyLife: string;
  skills: string[];
  outlook: string;
  salaryFcfa: string;
  salaryIntl: string;
  progression: string;
  womenShare: string;
  portrait: {
    label: string;
    role: string;
    quote: string;
    story: string;
  };
};

export type Formation = {
  id: string;
  name: string;
  kind: "Lycée technique" | "Université" | "Grande école" | "Formation professionnelle" | "En ligne certifiante";
  city: string;
  country: string;
  duration: string;
  cost: string;
  admission: string;
  scholarships: string[];
  outcomes: string;
  careerIds: string[];
  summary: string;
};

export type Scholarship = {
  id: string;
  name: string;
  audience: string;
  amount: string;
  deadlineLabel: string;
  criteria: string;
  dedicatedToGirls: boolean;
};

export type CalendarEvent = {
  id: string;
  title: string;
  date: string;
  kind: "Inscription" | "Concours" | "Portes ouvertes" | "Bourse";
  place: string;
  detail: string;
};

export type Guide = {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  sections: { heading: string; body: string }[];
};

export type Mentor = {
  id: string;
  displayName: string;
  field: string;
  city: string;
  bio: string;
  availability: string;
  verified: boolean;
  demo: boolean;
  talent: TalentKey;
  careerIds: string[];
};

export type QuizOption = {
  id: string;
  label: string;
  scores: Partial<Record<Riasec, number>>;
  talents: Partial<Record<TalentKey, number>>;
  unlockBranch?: string;
  skipBranch?: string;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  scene: string;
  kind: "base" | "followup";
  branch?: string;
  options: QuizOption[];
};

export type RankedTalent = {
  key: TalentKey;
  label: string;
  score: number;
  blurb: string;
};

export type RankedCareer = {
  careerId: string;
  title: string;
  match: number;
  why: string;
};

export type QuizResult = {
  id: string;
  goal: QuizGoal;
  profile: ProfileName;
  scores: Record<Riasec, number>;
  talents: RankedTalent[];
  answers: Record<string, string>;
  careers: RankedCareer[];
  careerIds: string[];
  mentorIds: string[];
  studyTracks: string[];
  createdAt: string;
};

export type Goal = {
  id: string;
  title: string;
  done: boolean;
  createdAt: string;
};

export type Catalog = {
  careers: Career[];
  formations: Formation[];
  scholarships: Scholarship[];
  events: CalendarEvent[];
  guides: Guide[];
  mentors: Mentor[];
  questions: QuizQuestion[];
};

export type CatalogKind = "careers" | "formations" | "scholarships" | "events" | "guides" | "mentors";
