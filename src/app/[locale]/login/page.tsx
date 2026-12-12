import { Suspense } from "react";
import { Shell } from "@/components/Shell";
import { AuthForm } from "@/components/AuthForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "ورود | FARID KOUPAEI" };

export default function Page() {
  return (
    <Shell>
      <Suspense>
        <AuthForm mode="login" />
      </Suspense>
    </Shell>
  );
}
