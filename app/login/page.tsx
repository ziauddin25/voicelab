import { redirect } from "next/navigation";
import { connection } from "next/server";
import { LoginForm } from "@/components/login-form";
import { LogoMark } from "@/components/icons";
import { isAuthenticated } from "@/lib/auth/session";
import { getConfigurationStatus } from "@/lib/config/env";

export const instant = false;

export default async function LoginPage() {
  await connection();
  if (await isAuthenticated()) {
    redirect("/");
  }

  const config = getConfigurationStatus();

  return (
    <main className="flex flex-1 items-center justify-center px-5 py-12">
      <div className="w-full max-w-sm rounded-2xl border border-line bg-surface p-8 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-3">
          <LogoMark className="h-9 w-9" />
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">My Voice Lab</h1>
        </div>
        <p className="mt-3 text-sm text-muted">
          Private studio. Sign in to continue.
        </p>
        {config.ok ? (
          <LoginForm />
        ) : (
          <p className="mt-6 rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">
            {config.message}
          </p>
        )}
      </div>
    </main>
  );
}
