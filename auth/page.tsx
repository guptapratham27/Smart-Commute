"use client";

import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getSupabaseClient } from "@/lib/supabase";

export default function AuthPage() {
  const supabase = useMemo(() => getSupabaseClient(), []);
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/dashboard";
  const redirectTo =
    typeof window === "undefined"
      ? undefined
      : `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event !== "SIGNED_IN" || !session) {
        return;
      }

      await fetch("/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          accessToken: session.access_token,
          refreshToken: session.refresh_token,
        }),
      });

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
    });

    return () => subscription.unsubscribe();
  }, [next, router, supabase]);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-6 py-16">
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-zinc-900">
        Sign in to Smart Commute Assistant
      </h1>
      <p className="mb-8 text-sm text-zinc-600">
        Use email/password or continue with Google.
      </p>
      <Auth
        supabaseClient={supabase}
        appearance={{ theme: ThemeSupa }}
        providers={["google"]}
        redirectTo={redirectTo}
        magicLink={false}
        showLinks
      />
    </main>
  );
}
