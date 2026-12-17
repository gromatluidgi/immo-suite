import postgres, { type Sql } from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { getServerEnvironment } from "@immo/config";
import { z } from "zod";
import { schema } from "./schema";

let serverConnection: Sql | undefined;

function getConnection(): Sql {
  const { DATABASE_URL } = getServerEnvironment();
  if (!DATABASE_URL) throw new Error("DATABASE_URL is required for server-side database access.");
  serverConnection ??= postgres(DATABASE_URL, {
    max: 1,
    prepare: false,
    idle_timeout: 20,
    connect_timeout: 10,
  });
  return serverConnection;
}

/**
 * Runs Drizzle work with a verified Supabase user ID placed in transaction-local PostgreSQL context.
 * Callers must get the ID from supabase.auth.getUser(); never forward a browser-provided identity.
 * DATABASE_URL must use a non-owner login role without SUPERUSER or BYPASSRLS privileges.
 */
export type AppDatabase = ReturnType<typeof drizzle<typeof schema>>;

export async function withUserDatabase<T>(
  userId: string,
  work: (database: AppDatabase) => Promise<T>,
) {
  const trustedUserId = z.uuid().parse(userId);
  const connection = getConnection();
  return connection.begin(async (transaction) => {
    const roles = await transaction.unsafe<{ rolsuper: boolean; rolbypassrls: boolean }[]>(
      "select rolsuper, rolbypassrls from pg_roles where rolname = current_user",
    );
    const role = roles[0];
    if (!role || role.rolsuper || role.rolbypassrls) {
      throw new Error("DATABASE_URL must use a non-superuser role without BYPASSRLS.");
    }
    await transaction`select set_config('app.user_id', ${trustedUserId}, true)`;
    const database = drizzle(transaction, { schema });
    return work(database);
  });
}
export { schema };
