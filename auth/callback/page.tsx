"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getSupabaseClient } from "@/lib/supabase";

async function persistSession(accessToken: string, refreshToken: string) {
  await fetch("/auth/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ accessToken, refreshToken }),
  });
}

export default function AuthCallbackPage() {
  const supabase = useMemo(() => getSupabaseClient(), []);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const finalizeAuth = async () => {
      const next = searchParams.get("next") ?? "/dashboard";
      const { data, error: sessionError } = await supabase.auth.getSession();
      const session = data.session;

      if (sessionError || !session) {
        setError("Unable to complete sign in. Please try again.");
        return;
      }

      await persistSession(session.access_token, session.refresh_token);

      const user = session.user;
      const userName =
        (user.user_metadata?.full_name as string | undefined) ||
        (user.user_metadata?.name as string | undefined) ||
        null;

      await supabase.from("users").upsert(
        {
          id: user.id,
          email: user.email ?? "",
          name: userName,
          timezone: "UTC",
          fcm_token: null,
        },
        { onConflict: "id" }
      );

      router.replace(next);
    };

    finalizeAuth();
  }, [router, searchParams, supabase]);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-6 py-16">
      <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
        Completing sign-in...
      </h1>
      <p className="mt-3 text-zinc-600">
        {error ?? "Please wait while we finalize your session."}
      </p>
    </main>
  );
}
