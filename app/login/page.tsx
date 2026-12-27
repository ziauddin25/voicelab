import { redirect } from "next/navigation";
import { connection } from "next/server";
import { LoginForm } from "@/components/login-form";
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
      <div className="w-full max-w-sm rounded-2xl border border-line bg-surface p-8 shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight">My Voice Lab</h1>
        <p className="mt-2 text-sm text-muted">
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
