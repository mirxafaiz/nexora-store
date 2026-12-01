// Small checks shared by the admin code.

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Database IDs look like "3f2b…-…". Checking first avoids sending junk to Supabase.
export function isUuid(value) {
  return typeof value === "string" && UUID.test(value);
}
