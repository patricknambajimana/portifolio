/**
 * Creates the tables and, if there are no projects yet, adds the starter ones.
 * Used by `npm run db:setup` and by the built-in development database.
 *
 * @param {{ exec(sql: string): Promise<unknown>, query(sql: string, params?: unknown[]): Promise<{ rows: any[] }> }} client
 * @param {string} schema Contents of schema.sql
 * @param {any[]} projects Contents of projects.json
 * @returns {Promise<number>} How many projects were added
 */
export async function setupDatabase(client, schema, projects) {
  await client.exec("begin");
  try {
    await client.exec(schema);
    const { rows } = await client.query("select count(*)::int as count from projects");
    const starters = rows[0].count === 0 ? projects : [];
    for (const [index, p] of starters.entries()) {
      await client.query(
        `insert into projects
           (name, tagline, summary, interface, server, data, repo_url, live_url, image_url, featured, position)
         values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
        [p.name, p.tagline, p.summary, p.interface, p.server, p.data, p.repoUrl, p.liveUrl, p.imageUrl, p.featured, index + 1],
      );
    }
    await client.exec("commit");
    return starters.length;
  } catch (error) {
    await client.exec("rollback");
    throw error;
  }
}
