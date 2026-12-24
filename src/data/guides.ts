import type { Guide } from "@/lib/types";

export const guides: Guide[] = [
  {
    id: "cv",
    title: "Rédiger un CV clair",
    summary: "Un CV d’une page, lisible, qui montre ce que tu sais déjà faire.",
    minutes: 8,
    sections: [
      {
        heading: "Commencer par l’essentiel",
        body: "En haut : ton nom, ta ville, un téléphone et un e-mail que tu consultes. Ajoute une phrase simple : « Lycéenne en terminale scientifique, intéressée par le numérique et les stages d’observation. »",
      },
      {
        heading: "Montrer des preuves",
        body: "Une expérience peut être un stage, un projet scolaire, une responsabilité associative ou une activité familiale. Pour chacune, écris ce que tu as fait et ce que cela a produit.",
      },
      {
        heading: "Rester lisible",
        body: "Une page suffit souvent. Choisis une police simple, des titres nets et aucun paragraphe trop long. Relis à voix haute : si une phrase bloque, simplifie-la.",
      },
    ],
  },
  {
    id: "lettre",
    title: "Écrire une lettre de motivation",
    summary: "Trois paragraphes pour dire pourquoi cette formation ou ce stage, et ce que tu y apportes.",
    minutes: 10,
    sections: [
      {
        heading: "Pourquoi ici",
        body: "Nomme la formation, l’école ou l’entreprise. Montre que tu as regardé ce qu’elle propose vraiment, pas seulement son nom.",
      },
      {
        heading: "Pourquoi toi",
        body: "Relie une ou deux expériences à ce qui est demandé. Un exemple précis vaut mieux qu’une liste de qualités.",
      },
      {
        heading: "La suite",
        body: "Termine par ce que tu souhaites apprendre et par une formule simple de disponibilité pour un entretien.",
      },
    ],
  },
  {
    id: "entretien",
    title: "Préparer un entretien",
    summary: "Arriver prête, répondre avec des exemples, et poser une question à ton tour.",
    minutes: 9,
    sections: [
      {
        heading: "Avant",
        body: "Relis ton dossier. Prépare trois exemples : une réussite, une difficulté surmontée, et une raison concrète de candidater. Vérifie le lieu, l’heure et la tenue attendue.",
      },
      {
        heading: "Pendant",
        body: "Écoute la question jusqu’au bout. Réponds en une idée claire, puis un exemple. Si tu ne sais pas, dis-le et explique comment tu chercherais la réponse.",
      },
      {
        heading: "Après",
        body: "Note ce qui s’est bien passé et ce que tu referais autrement. Un entretien est aussi un entraînement.",
      },
    ],
  },
  {
    id: "parole",
    title: "Prendre la parole",
    summary: "Parler devant un groupe sans chercher la perfection.",
    minutes: 7,
    sections: [
      {
        heading: "Préparer une idée centrale",
        body: "Choisis une phrase que le public doit retenir. Construis le reste autour d’elle.",
      },
      {
        heading: "S’entraîner à voix haute",
        body: "Deux répétitions suffisent souvent. Chronomètre-toi. Regarde un point au fond de la salle, puis une personne, puis une autre.",
      },
      {
        heading: "Accueillir le trac",
        body: "Le trac n’est pas un échec. Respirer lentement avant de commencer aide la voix à se poser.",
      },
    ],
  },
  {
    id: "confiance",
    title: "Renforcer sa confiance",
    summary: "Repérer ses talents, y compris ceux que l’on croit ordinaires, et les faire grandir.",
    minutes: 8,
    sections: [
      {
        heading: "Nommer ce qui est déjà là",
        body: "Un don caché n’est pas toujours spectaculaire. Savoir calmer un conflit, démonter un problème ou tenir un budget sont des talents réels.",
      },
      {
        heading: "Chercher des preuves",
        body: "Demande à une personne de confiance : « Dans quelle situation m’as-tu vue à l’aise ? » Note la réponse. Elle compte.",
      },
      {
        heading: "Passer à l’action petite",
        body: "La confiance grandit après un geste réussi, pas avant. Choisis une action de cette semaine : une question en classe, une visite, un message à une marraine.",
      },
    ],
  },
];
