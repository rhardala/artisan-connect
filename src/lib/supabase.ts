import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://jfhujleqvshjhcyozynu.supabase.co";
const supabaseKey = "sb_publishable_8XwcVXeUPYt-p_Jsq-SH4g_Y-Lkpc44";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);