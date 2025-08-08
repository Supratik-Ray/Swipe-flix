import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://saihojyhxwpvqsddzziq.supabase.co";
const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNhaWhvanloeHdwdnFzZGR6emlxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQxOTQ4MzgsImV4cCI6MjA2OTc3MDgzOH0.Bopjg7AY7iFQ8JwXFkaBYFShW4IVJg6zFvg6g27Uo9s";

// Create a single supabase client for interacting with your database
const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

export default supabase;
