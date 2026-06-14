/* =========================================================
   Supabase cloud sync — configuration
   ---------------------------------------------------------
   Fill these in to enable cross-device sync. See SUPABASE_SETUP.md
   for step-by-step instructions (where to register, which SQL to run,
   and where to copy these two values from).

   • url       — your project URL,  e.g. https://abcdwxyz.supabase.co
   • anonKey   — your project's PUBLIC anon key (safe to keep here)
   • workspace — a shared name. Use the SAME value on every device /
                 in every copy that should share the same data
                 (e.g. your school or class name, no spaces).

   Leave url / anonKey empty to keep the app fully offline (localStorage only).
   ========================================================= */
window.SUPABASE_CONFIG = {
  url:       'https://oracpbfcmrzylgfdstpj.supabase.co',
  anonKey:   'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9yYWNwYmZjbXJ6eWxnZmRzdHBqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEzNjIwMDgsImV4cCI6MjA5NjkzODAwOH0.sRxr105J8N0wCv9PoFSku2wPjtKRnK5gNJeIEmxxhTw',
  workspace: 'default'
};
