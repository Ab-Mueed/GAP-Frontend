import { redirect } from "next/navigation";
import { MENTORS, ROUTES } from "@/data/keigap";

export function generateStaticParams() {
  return MENTORS.map((mentor) => ({ id: mentor.id }));
}

export default async function LegacyMentorProfileRedirect(
  props: PageProps<"/mentors/[id]">
) {
  const { id } = await props.params;
  redirect(ROUTES.member.mentorProfile(id));
}
