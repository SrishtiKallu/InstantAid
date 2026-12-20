import type { Config } from "@netlify/functions";

export default async (): Promise<Response> =>
  Response.json({ status: "ok", env: process.env.APP_ENV ?? "local" });

export const config: Config = {
  path: "/api/health",
};
