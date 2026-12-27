import "server-only";

import {
  isAuthApiError,
  isAuthError,
  isAuthSessionMissingError,
  type User,
} from "@supabase/supabase-js";
import { cache } from "react";
import { notFound, redirect } from "next/navigation";
import { createClient } from "./server";
import type { Tables } from "../types/database.types";

type ProfileRole = Tables<"profiles">["role"];

const APP_ROLES = [
  "admin",
  "staff",
  "customer",
] as const satisfies readonly ProfileRole[];

export type AppRole = (typeof APP_ROLES)[number];

function isAppRole(role: string): role is AppRole {
  return APP_ROLES.some((validRole) => validRole === role);
}

function isInvalidSessionError(error: unknown): boolean {
  return (
    isAuthSessionMissingError(error) ||
    (isAuthApiError(error) && [401, 403].includes(error.status)) ||
    (isAuthError(error) && error.code === "invalid_jwt")
  );
}

const getSupabase = cache(createClient);

// This function is used to ensure that the user is authenticated and has a valid session.
// If the user is not authenticated, they will be redirected to the login page.
export const requireUser = cache(async (): Promise<User> => {
  const supabase = await getSupabase();
  const { data, error } = await supabase.auth.getUser();

  if (error) {
    if (isInvalidSessionError(error)) {
      redirect("/admin/login");
    }

    throw new Error("Failed to verify the authenticated user", {
      cause: error,
    });
  }

  if (!data.user) {
    redirect("/admin/login");
  }

  return data.user;
});


// This function is used to handle login attempts safely without creating an infinite redirect loop if the user is not logged in.
export const getOptionalUserRole = cache(
  async (): Promise<{ user: User; role: AppRole | null } | null> => {
    const supabase = await getSupabase();
    const { data, error } = await supabase.auth.getUser();

    if (error) {
      if (isInvalidSessionError(error)) {
        return null;
      }

      throw new Error("Failed to verify the authenticated user", {
        cause: error,
      });
    }

    if (!data.user) {
      return null;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", data.user.id)
      .maybeSingle();

    if (profileError) {
      throw new Error("Failed to load the authenticated user's profile role", {
        cause: profileError,
      });
    }

    return {
      user: data.user,
      role: profile && isAppRole(profile.role) ? profile.role : null,
    };
  },
);

// This function retrieves the authenticated user's profile role from the database.
const getProfileRole = cache(async (userId: string): Promise<AppRole> => {
  const supabase = await getSupabase();
  const { data, error } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    throw new Error("Failed to load the authenticated user's profile role", {
      cause: error,
    });
  }

  if (!data || !isAppRole(data.role)) {
    notFound();
  }

  return data.role;
});

// Retrieves the authenticated user and their role, ensuring that the user has one of the allowed roles.
export async function requireRole(
  allowedRoles: readonly AppRole[],
): Promise<{ user: User; role: AppRole }> {
  const user = await requireUser();

  if (allowedRoles.length === 0) {
    notFound();
  }

  const role = await getProfileRole(user.id);

  if (!allowedRoles.includes(role)) {
    notFound();
  }

  return { user, role };
}
