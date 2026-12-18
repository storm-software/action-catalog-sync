/* -------------------------------------------------------------------

    🗲 Storm Software - Action Catalog Sync

 This code was released as part of the Action Catalog Sync project. Action Catalog Sync
 is maintained by Storm Software under the Apache-2.0 license, and is
 free for commercial and private use. For more information, please visit
 our licensing page at https://stormsoftware.com/licenses/projects/action-catalog-sync.

 Website:                  https://stormsoftware.com
 Repository:               https://github.com/storm-software/action-catalog-sync
 Documentation:            https://docs.stormsoftware.com
 Contact:                  https://stormsoftware.com/contact

 SPDX-License-Identifier:  Apache-2.0

 ------------------------------------------------------------------- */

// Ported from storm-dev. A refused sync is a warning by default:
// the catalog service keeps what it had and shows why on the location.

import * as core from "@actions/core";
import { readFile } from "node:fs/promises";
import { parseAllDocuments } from "yaml";

const trim = (url: string) => url.replace(/\/+$/, "");

async function serviceToken(auth: string, aud: string): Promise<string> {
  const oidc = await core.getIDToken(auth);
  const exchanged = await fetch(`${auth}/service/token/github`, {
    method: "POST",
    headers: { authorization: `Bearer ${oidc}`, "content-type": "application/json" },
    body: JSON.stringify({ aud }),
    signal: AbortSignal.timeout(30_000)
  });
  if (!exchanged.ok) throw new Error(`auth's token exchange: HTTP ${exchanged.status}`);

  return ((await exchanged.json()) as { token: string }).token;
}

const locationId = core.getInput("location-id", { required: true });
const file = core.getInput("file") || "catalog-info.yaml";
const failOnError = core.getBooleanInput("fail-on-error");

try {
  const parsed = parseAllDocuments(await readFile(file, "utf8"));
  const errors = parsed.flatMap(document => document.errors);
  if (errors.length) throw new Error(errors.map(error => error.message).join("\n"));
  const documents = parsed
    .map(document => document.toJS())
    .filter(document => document !== null && document !== undefined);

  const token = await serviceToken(trim(core.getInput("auth-url")), "catalog-worker");
  core.setSecret(token);
  const response = await fetch(
    `${trim(core.getInput("catalog-url"))}/api/v1/catalog/locations/${encodeURIComponent(locationId)}/documents`,
    {
      method: "PUT",
      headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
      body: JSON.stringify({ documents }),
      signal: AbortSignal.timeout(60_000)
    }
  );
  const body = (await response.json().catch(() => ({}))) as Record<string, unknown>;
  if (!response.ok) {
    throw new Error(`catalog-worker: HTTP ${response.status}${body.error ? `\n${body.error}` : ""}`);
  }

  for (const key of ["created", "updated", "deleted", "unchanged"]) {
    core.setOutput(key, String(body[key] ?? 0));
  }
  core.info(
    `Synced ${file}: ${body.created} created, ${body.updated} updated, ${body.deleted} deleted, ${body.unchanged} unchanged`
  );
} catch (error) {
  const message = `${file} wasn't synced to the catalog: ${error instanceof Error ? error.message : String(error)}`;
  if (failOnError) core.setFailed(message);
  else core.warning(message);
}
