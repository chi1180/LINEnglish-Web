import { initialClient } from "./initial";
import type { Database } from "./supabase_db_types";

async function checkUserinfo(line_user_id: string) {
  const supabase = initialClient();
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("line_user_id", line_user_id);

  if (error) {
    throw error;
  }

  return data;
}

async function addUserinfo(
  user_ifno: Database["public"]["Tables"]["users"]["Insert"],
) {
  const supabase = initialClient();

  const { data, error } = await supabase.from("users").insert(user_ifno);

  if (error) {
    throw error;
  }

  return data;
}

export { checkUserinfo, addUserinfo };
