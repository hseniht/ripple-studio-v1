"use server";

import { isAuthApiError } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { createClient } from "../../../lib/supabase/server";

type AdminLoginResult = { error: string } | { success: true };

const INVALID_CREDENTIALS = "Invalid email or password.";
const ACCESS_DENIED = "This account does not have access to the admin area.";
const TEMPORARY_ERROR = "Unable to sign in right now. Please try again.";

function isInvalidCredentials(error: unknown): boolean {
  return isAuthApiError(error) && error.code === "invalid_credentials";
}

async function clearSession(supabase: Awaited<ReturnType<typeof createClient>>) {
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error("Failed to clear the new authentication session");
  }
}

async function authenticateAdmin(
  email: string,
  password: string,
): Promise<AdminLoginResult> {
  let supabase: Awaited<ReturnType<typeof createClient>> | undefined;
  let sessionEstablished = false;

  try {
    supabase = await createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      return {
        error: isInvalidCredentials(signInError)
          ? INVALID_CREDENTIALS
          : TEMPORARY_ERROR,
      };
    }

    sessionEstablished = true;

    const { data: userData, error: userError } = await supabase.auth.getUser();

    if (userError || !userData.user) {
      await clearSession(supabase);
      return { error: TEMPORARY_ERROR };
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userData.user.id)
      .maybeSingle();

    if (profileError) {
      await clearSession(supabase);
      return { error: TEMPORARY_ERROR };
    }

    if (profile?.role !== "admin") {
      await clearSession(supabase);
      return { error: ACCESS_DENIED };
    }

    return { success: true };
  } catch {
    if (supabase && sessionEstablished) {
      try {
        await clearSession(supabase);
      } catch {
        return { error: TEMPORARY_ERROR };
      }
    }

    return { error: TEMPORARY_ERROR };
  }
}

export async function adminLogin(
  formData: FormData,
): Promise<AdminLoginResult> {
  const emailValue = formData.get("email");
  const passwordValue = formData.get("password");

  if (typeof emailValue !== "string") {
    return { error: "Enter your email address." };
  }

  const email = emailValue.trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Enter a valid email address." };
  }

  if (typeof passwordValue !== "string" || passwordValue.length === 0) {
    return { error: "Enter your password." };
  }

  const result = await authenticateAdmin(email, passwordValue);

  if ("success" in result) {
    redirect("/admin");
  }

  return result;
}
