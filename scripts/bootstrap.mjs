#!/usr/bin/env zx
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

import { chalk, echo } from "zx";

try {
  echo`${chalk.whiteBright("⚙️  Bootstrapping the repository...")}`;

  echo`${chalk.green(" ✔ Completed repository bootstrapping successfully!")}`;
} catch (error) {
  echo`${chalk.red(
    error?.message
      ? error.message
      : "A failure occurred while bootstrapping the repository"
  )}`;

  process.exit(1);
}
