import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") redirect("/login?next=/admin");
  return session;
}

export function fail(path: string, msg: string): never {
  redirect(`${path}?e=${encodeURIComponent(msg)}`);
}
