import { redirect } from "next/navigation";

export default async function HoroscopeIdPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await params;
  redirect("/coming-soon");
}

