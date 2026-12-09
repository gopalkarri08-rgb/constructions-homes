import "server-only";
import { createClient } from "@supabase/supabase-js";

export function isServiceRoleConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY,
  );
}

export function createAdminClient() {
  if (!isServiceRoleConfigured()) return null;

  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    },
  );
}

/** A throwaway anon client with no stored session, for checking a password without signing anyone in. */
export function createPlainClient() {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** Lists every file path under a folder, following sub-folders a few levels down. */
export async function listAllFiles(admin, bucket, folder, depth = 0) {
  const { data } = await admin.storage.from(bucket).list(folder, { limit: 1000 });
  const out = [];
  for (const entry of data || []) {
    const path = `${folder}/${entry.name}`;
    if (entry.id) out.push(path);
    else if (depth < 4) out.push(...(await listAllFiles(admin, bucket, path, depth + 1)));
  }
  return out;
}
