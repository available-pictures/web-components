import { defineConfig } from "oxlint";

import common from "@available-pictures/oxlint-plugin-config/common";
import react from "@available-pictures/oxlint-plugin-config/react";

export default defineConfig({
  extends: [common, react],
  ignorePatterns: ["**/.turbo"],
});
