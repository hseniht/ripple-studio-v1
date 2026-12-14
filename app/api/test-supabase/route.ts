import { createClient } from "@/lib/supabase/server";
import { unstable_rethrow } from "next/navigation";

export async function GET() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("classes")
      .select("id")
      .eq("is_active", true)
      .limit(1);

    if (error) {
      console.error("Supabase connection test query failed:", error.message);
      return Response.json(
        { success: false, message: "Supabase connection failed" },
        { status: 500 },
      );
    }

    return Response.json({
      success: true,
      message: "Supabase connection successful",
      recordFound: data.length > 0,
    });
  } catch (error) {
    unstable_rethrow(error);
    console.error("Supabase connection test failed:", error);
    return Response.json(
      { success: false, message: "Supabase connection failed" },
      { status: 500 },
    );
  }
}
