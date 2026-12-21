const { execFileSync } = require("node:child_process");
const { existsSync } = require("node:fs");
const { PHASE_PRODUCTION_BUILD } = require("next/constants");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
};

module.exports = (phase) => {
  const hasBothDocuments =
    existsSync("../better-lyrics/PRIVACY.md") && existsSync("../better-lyrics/TERMS.md");
  if (process.env.BETTER_LYRICS_DIR || hasBothDocuments) return nextConfig;
  if (phase !== PHASE_PRODUCTION_BUILD) {
    return { ...nextConfig, env: { BETTER_LYRICS_REVISION: "master" } };
  }

  // GitHub can cache individual branch URLs past a deploy hook. Pin both files
  // to the same current commit before Next starts the static page workers.
  const ref = execFileSync(
    "git",
    ["ls-remote", "--exit-code", "https://github.com/better-lyrics/better-lyrics.git", "refs/heads/master"],
    { encoding: "utf8", timeout: 15000 }
  );
  return { ...nextConfig, env: { BETTER_LYRICS_REVISION: ref.split("\t")[0] } };
};
