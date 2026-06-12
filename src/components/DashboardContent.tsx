import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Course } from "@/lib/supabase/types";
import DashboardGrid from "./DashboardGrid";

export default async function DashboardContent() {
  const supabase = createServerSupabaseClient();

  const { data: courses, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(
      `Failed to fetch courses: ${error.message}. Please verify your Supabase configuration.`
    );
  }

  return <DashboardGrid courses={(courses as Course[]) || []} />;
}
