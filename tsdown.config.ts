/* -------------------------------------------------------------------

          🗲 Storm Software - Action Catalog Sync

 This code was released as part of the Action Catalog Sync project. Action Catalog Sync
 is maintained by Storm Software under the Apache-2.0 license, and is
 free for commercial and private use. For more information, please visit
 our licensing page at https://stormsoftware.com/licenses/projects/Action Catalog Sync.

 Website:                  https://stormsoftware.com
 Repository:               https://github.com/storm-software/action-catalog-sync
 Documentation:            https://docs.stormsoftware.com
 Contact:                  https://stormsoftware.com/contact

 SPDX-License-Identifier:  Apache-2.0

 ------------------------------------------------------------------- */

import { defineConfig } from "tsdown";

export default defineConfig({
  entry: "src/index.ts",
  target: "esnext",
  outDir: "dist",
  format: "esm",
  cjsDefault: true,
  treeshake: true,
  exports: false,
  clean: true,
  sourcemap: false,
  platform: "node",
  tsconfig: "./tsconfig.json",
  minify: true,
  dts: false,
  shims: true,
  fixedExtension: false,
  nodeProtocol: true,
  unbundle: false,
  deps: {
    alwaysBundle: ["@actions/*", "yaml"],
    onlyBundle: false
  }
});
