import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const supabaseUrl = "https://nimqzxlxrljizdjivfst.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5pbXF6eGx4cmxqaXpkaml2ZnN0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUwMDU5NzUsImV4cCI6MjA4MDU4MTk3NX0.z-e8qFtZ0yr3cWohApuk2yzgQcbFf21L5ac5nNNOE48";

const supabase = createClient("https://nimqzxlxrljizdjivfst.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5pbXF6eGx4cmxqaXpkaml2ZnN0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUwMDU5NzUsImV4cCI6MjA4MDU4MTk3NX0.z-e8qFtZ0yr3cWohApuk2yzgQcbFf21L5ac5nNNOE48"
)

export default supabase;