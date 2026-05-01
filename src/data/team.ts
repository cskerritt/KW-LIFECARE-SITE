import type { TeamMember } from "@/types";

export const team: TeamMember[] = [
  // ── Leadership ─────────────────────────────────────────────────
  {
    slug: "jesse-wolstein",
    name: "Jesse Wolstein, M.D., M.A.",
    title: "Chief Medical Director & Life Care Planner",
    credentials: ["M.D.", "M.A.", "CLCP"],
    role: "leadership",
    bio: "Dr. Jesse Wolstein is a board-certified emergency medicine physician with 10 years of clinical experience, a Certified Life Care Planner (CLCP), and holder of a Master's in Rehabilitation Counseling. He develops comprehensive, evidence-based life care plans drawing on direct clinical experience and provides medical foundation reviews, life expectancy analyses, and expert witness testimony.",
    specialties: ["Life Care Planning", "Medical Foundation Review", "Life Expectancy Analysis", "Expert Testimony", "Medical-Legal Consulting"],
    statesServed: ["NJ", "NY"],
    imageUrl: "/team/jesse-wolstein.jpg",
  },

  // ── Administration ────────────────────────────────────────────
  {
    slug: "cara-creighton",
    name: "Cara Creighton",
    title: "Life Care Plan Administrator",
    credentials: [],
    role: "support",
    bio: "Cara Creighton supports the life care planning practice with case administration, documentation, and coordination from intake through plan delivery.",
    specialties: ["Life Care Plan Administration", "Case Coordination"],
    statesServed: ["NJ", "NY"],
    imageUrl: "/team/cara-creighton.jpg",
  },
  {
    slug: "lizette-mendoza",
    name: "Lizette Mendoza",
    title: "Life Care Plan Administrator",
    credentials: [],
    role: "support",
    bio: "Lizette Mendoza provides administrative support for the life care planning practice, coordinating case materials, scheduling, and attorney communications.",
    specialties: ["Life Care Plan Administration", "Case Coordination"],
    statesServed: ["NJ", "NY"],
    imageUrl: "/team/lizette-mendoza.jpg",
  },
];

export function getTeamByRole(role: string): TeamMember[] {
  return team.filter((t) => t.role === role);
}

export function getTeamByState(stateAbbreviation: string): TeamMember[] {
  return team.filter((t) => t.statesServed.includes(stateAbbreviation));
}
