import { createClient } from "@supabase/supabase-js";
import type { Database } from "./supabase_db_types";

function initialClient() {
  const supabaseUrl = "https://lnuvljwkvgqxafthhtyz.supabase.co";
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY;

  if (supabaseKey) {
    const supabase = createClient<Database>(supabaseUrl, supabaseKey);

    return supabase;
  }

  throw new Error(
    "An environment value 'NEXT_PUBLIC_SUPABASE_KEY' couldn't found",
  );
}

export { initialClient };
