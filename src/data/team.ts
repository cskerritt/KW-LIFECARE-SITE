import type { TeamMember } from "@/types";

export const team: TeamMember[] = [
  {
    slug: "dan-wolstein",
    name: "Dan Wolstein, Ph.D.",
    title: "President",
    credentials: ["Ph.D.", "CRC", "CLCP", "IPEC", "ABVE/D", "LRC", "FVE", "CVE"],
    role: "leadership",
    bio: "Dr. Wolstein leads KWVRS with doctoral-level expertise in rehabilitation counseling from East Carolina University. He served as President of the American Board of Vocational Experts (2023-2025) and brings decades of experience in vocational evaluation and forensic rehabilitation.",
    specialties: ["Vocational Evaluation", "Earning Capacity Analysis", "Life Care Planning", "Expert Testimony"],
    statesServed: ["NJ", "NY", "MA", "VA", "RI", "CT", "PA"],
  },
  {
    slug: "jesse-wolstein",
    name: "Jesse Wolstein, M.D., M.A.",
    title: "Chief Medical Director",
    credentials: ["M.D.", "M.A.", "CLCP"],
    role: "leadership",
    bio: "Dr. Jesse Wolstein is a board-certified emergency medicine physician with 10 years of clinical experience. He holds a Master's in Rehabilitation Counseling and specializes in medical-legal consulting and standard of care analysis.",
    specialties: ["Standard of Care Analysis", "Medical-Legal Consulting", "Life Care Planning"],
    statesServed: ["NJ", "NY"],
  },
  {
    slug: "sharon-hirsch",
    name: "Sharon Hirsch, M.S.",
    title: "Chief Operating Officer",
    credentials: ["M.S.", "CRC"],
    role: "leadership",
    bio: "Sharon Hirsch previously served as Supervisory Vocational Rehabilitation Counselor at the VA Central Office and as Director of Human Resources for a major PR firm. She oversees all operations at KWVRS.",
    specialties: ["Vocational Rehabilitation", "Operations Management"],
    statesServed: ["NJ", "NY"],
  },
  {
    slug: "matthew-putts",
    name: "Matthew R. Putts, Ph.D.",
    title: "Chief Strategy Officer",
    credentials: ["Ph.D.", "LPC", "LRC", "NCC", "CRC", "CLCP", "IPEC", "CVE"],
    role: "leadership",
    bio: "Dr. Putts is a licensed professional counselor and certified rehabilitation counselor with experience as CEO of a nonprofit community rehabilitation program. He leads strategy and business development at KWVRS.",
    specialties: ["Vocational Evaluation", "Life Care Planning", "Rehabilitation Counseling"],
    statesServed: ["NJ", "NY", "VA"],
  },
];

export function getTeamByRole(role: string): TeamMember[] {
  return team.filter((t) => t.role === role);
}

export function getTeamByState(stateAbbreviation: string): TeamMember[] {
  return team.filter((t) => t.statesServed.includes(stateAbbreviation));
}
