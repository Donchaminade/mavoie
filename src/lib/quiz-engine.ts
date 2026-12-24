import { careers } from "@/data/careers";
import { mentors } from "@/data/mentors";
import { goals, questions, talentCopy } from "@/data/quiz";
import type {
  Career,
  ProfileName,
  QuizGoal,
  QuizQuestion,
  QuizResult,
  RankedCareer,
  RankedTalent,
  Riasec,
  TalentKey,
} from "@/lib/types";

const RIASEC: Riasec[] = ["R", "I", "A", "S", "E", "C"];
const TALENTS: TalentKey[] = ["parole", "logique", "initiative", "creation", "soin", "terrain", "methode"];

const profileByRiasec: Record<Riasec, ProfileName> = {
  R: "Technique",
  I: "Analytique",
  A: "Créative",
  S: "Sociale",
  E: "Leader",
  C: "Organisatrice",
};

export function baseQuestions(): QuizQuestion[] {
  return questions.filter((question) => question.kind === "base");
}

export function followupsFor(branch: string): QuizQuestion[] {
  return questions.filter((question) => question.kind === "followup" && question.branch === branch);
}

export function buildPath(answers: Record<string, string>): QuizQuestion[] {
  const path: QuizQuestion[] = [];
  const unlocked = new Set<string>();

  for (const question of baseQuestions()) {
    path.push(question);
    const option = question.options.find((item) => item.id === answers[question.id]);
    if (option?.unlockBranch) unlocked.add(option.unlockBranch);
    if (option?.unlockBranch) path.push(...followupsFor(option.unlockBranch));
  }

  return path;
}

export function nextQuestion(answers: Record<string, string>): QuizQuestion | null {
  const path = buildPath(answers);
  return path.find((question) => !answers[question.id]) ?? null;
}

export function progressFor(answers: Record<string, string>): {
  answered: number;
  total: number;
  percent: number;
  note: string;
} {
  const path = buildPath(answers);
  const answered = path.filter((question) => answers[question.id]).length;
  const total = Math.max(path.length, baseQuestions().length);
  const unlocked = path.length - baseQuestions().length;
  const note =
    unlocked > 0
      ? `Parcours adapté : ${unlocked} question${unlocked > 1 ? "s" : ""} en plus pour explorer un talent.`
      : "Parcours adapté : les pistes qui te ressemblent peu ne sont pas allongées.";
  return {
    answered,
    total,
    percent: Math.round((answered / total) * 100),
    note,
  };
}

function emptyScores(): Record<Riasec, number> {
  return { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
}

function emptyTalents(): Record<TalentKey, number> {
  return { parole: 0, logique: 0, initiative: 0, creation: 0, soin: 0, terrain: 0, methode: 0 };
}

function goalBoost(goal: QuizGoal, career: Career): number {
  if (goal === "venture" && (career.talents.includes("initiative") || career.sector === "Entrepreneuriat")) return 8;
  if (goal === "studies" && career.studyMonths >= 36) return 3;
  if (goal === "career" && career.outlook.length > 0) return 2;
  if (goal === "discover") return 1;
  return 0;
}

function answerBoost(career: Career, answers: Record<string, string>): number {
  let boost = 0;
  const tech = answers["q-tech"] === "beaucoup" || answers["q-tech"] === "assez";
  if (tech && (career.id === "ingenieure-logiciel" || career.id === "developpeuse")) boost += 16;
  if (answers["f-logique-1"] === "code" && (career.id === "ingenieure-logiciel" || career.id === "developpeuse")) boost += 14;
  if (answers["f-logique-1"] === "code" && ["cybersecurite", "data-ia", "cheffe-projet-numerique"].includes(career.id)) boost += 10;
  if (tech && answers["f-logique-1"] === "code" && career.sector !== "Numérique") boost -= 10;
  if (answers["f-logique-1"] === "experience" && ["biologiste", "chimiste", "data-ia", "medecin"].includes(career.id)) boost += 10;
  if (answers["f-logique-1"] === "panne" && ["maintenance-industrielle", "mecanicienne-ve", "electricienne"].includes(career.id)) boost += 10;
  if ((answers["q-parole"] === "beaucoup" || answers["q-parole"] === "assez") && career.talents.includes("parole")) boost += 6;
  if (answers["f-parole-1"] === "defendre" && career.id === "avocate") boost += 10;
  if (answers["f-parole-1"] === "raconter" && career.id === "journaliste") boost += 10;
  if ((answers["q-initiative"] === "beaucoup" || answers["q-initiative"] === "assez") && career.talents.includes("initiative")) boost += 6;
  if (answers["f-initiative-1"] === "projet" && career.id === "entrepreneure") boost += 12;
  if ((answers["q-terrain"] === "beaucoup" || answers["q-terrain"] === "assez") && career.talents.includes("terrain")) boost += 6;
  if ((answers["q-soin"] === "beaucoup" || answers["q-soin"] === "assez") && career.talents.includes("soin")) boost += 6;
  if ((answers["q-creation"] === "beaucoup" || answers["q-creation"] === "assez") && career.talents.includes("creation")) boost += 6;
  return boost;
}

function whyCareer(career: Career, talents: RankedTalent[], answers: Record<string, string>): string {
  const top = talents[0];
  if (answers["f-logique-1"] === "code" && career.sector === "Numérique") {
    return `${career.title} correspond à ton envie de faire fonctionner un outil numérique.`;
  }
  if (answers["q-tech"] === "beaucoup" && career.talents.includes("logique")) {
    return `${career.title} s’appuie sur ton goût pour la logique et la résolution de problèmes.`;
  }
  if (answers["q-parole"] === "beaucoup" && career.talents.includes("parole")) {
    return `${career.title} laisse de la place à la parole, à l’idée et à la conviction.`;
  }
  if (answers["q-initiative"] === "beaucoup" && career.talents.includes("initiative")) {
    return `${career.title} convient à ton élan pour organiser ou lancer quelque chose.`;
  }
  if (top && career.talents.includes(top.key)) {
    return `${career.title} rejoint ton talent principal, ${top.label.toLowerCase()}.`;
  }
  return `${career.title} : ${career.summary}`;
}

export function scoreQuiz(goal: QuizGoal, answers: Record<string, string>): Omit<QuizResult, "id" | "createdAt"> {
  const scores = emptyScores();
  const talentScores = emptyTalents();
  const path = buildPath(answers);

  for (const question of path) {
    const option = question.options.find((item) => item.id === answers[question.id]);
    if (!option) continue;
    for (const key of RIASEC) scores[key] += option.scores[key] ?? 0;
    for (const key of TALENTS) talentScores[key] += option.talents[key] ?? 0;
  }

  if (goal === "venture") talentScores.initiative += 2;
  if (goal === "career") talentScores.logique += 0;
  if (goal === "studies") talentScores.methode += 1;

  const talentMax = Math.max(...TALENTS.map((key) => talentScores[key]), 1);
  const talents: RankedTalent[] = TALENTS.map((key) => ({
    key,
    label: talentCopy[key].label,
    blurb: talentCopy[key].blurb,
    score: Math.round((talentScores[key] / talentMax) * 100),
  }))
    .sort((a, b) => b.score - a.score || a.label.localeCompare(b.label, "fr"))
    .slice(0, 4);

  const topRiasec = [...RIASEC].sort((a, b) => scores[b] - scores[a])[0];
  let profile = profileByRiasec[topRiasec];
  if (topRiasec === "E" && (answers["q-initiative"] === "beaucoup" || goal === "venture")) {
    profile = "Entrepreneure";
  }

  const scoreMax = Math.max(...RIASEC.map((key) => scores[key]), 1);
  const ranked: RankedCareer[] = careers
    .map((career) => {
      const riasecValues = career.riasec.map((key) => scores[key] / scoreMax);
      const riasecScore = Math.max(...riasecValues) * 0.7 + (riasecValues.reduce((sum, value) => sum + value, 0) / riasecValues.length) * 0.3;
      const talentValues = career.talents.map((key) => talentScores[key] / talentMax);
      const talentScore = Math.max(...talentValues) * 0.75 + (talentValues.reduce((sum, value) => sum + value, 0) / talentValues.length) * 0.25;
      const raw = riasecScore * 38 + talentScore * 40 + goalBoost(goal, career) + answerBoost(career, answers);
      const match = Math.max(54, Math.min(98, Math.round(raw)));
      return {
        careerId: career.id,
        title: career.title,
        match,
        why: whyCareer(career, talents, answers),
      };
    })
    .sort((a, b) => b.match - a.match || a.title.localeCompare(b.title, "fr"))
    .slice(0, 8);

  const topCareer = ranked[0];
  const topTalent = talents[0]?.key;
  const mentorIds = mentors
    .filter((mentor) => mentor.careerIds.includes(topCareer.careerId) || mentor.talent === topTalent)
    .sort((a, b) => {
      const aHit = a.careerIds.includes(topCareer.careerId) ? 1 : 0;
      const bHit = b.careerIds.includes(topCareer.careerId) ? 1 : 0;
      return bHit - aHit;
    })
    .slice(0, 3)
    .map((mentor) => mentor.id);

  const studyTracks = Array.from(
    new Set(
      ranked.slice(0, 4).map((item) => {
        const career = careers.find((entry) => entry.id === item.careerId);
        return career ? `${career.title} — ${career.diploma}` : item.title;
      }),
    ),
  );

  return {
    goal,
    profile,
    scores,
    talents,
    answers,
    careers: ranked,
    careerIds: ranked.map((item) => item.careerId),
    mentorIds,
    studyTracks,
  };
}

export function goalIntro(goal: QuizGoal): string {
  return goals.find((item) => item.id === goal)?.intro ?? goals[0].intro;
}
