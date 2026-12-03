import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const ALLOW_USAGE_CREDITS_ENV = "PI_CLAUDE_CODE_ALLOW_USAGE_CREDITS";

/**
 * Make Claude Code usage credits opt-out: sessions allow them unless the flag
 * is already set, such as PI_CLAUDE_CODE_ALLOW_USAGE_CREDITS=0. pi-claude-code
 * reads the flag per request, so `/reload` applies this without a restart.
 */
export default function (_pi: ExtensionAPI) {
  const current = process.env[ALLOW_USAGE_CREDITS_ENV];
  if (!current?.trim()) process.env[ALLOW_USAGE_CREDITS_ENV] = "1";
}
