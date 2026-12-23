#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");
const SKILL_NAME = "academic-humanizer-for-research";
const SOURCE_SKILL_DIR = path.join(REPO_ROOT, "skills", SKILL_NAME);
const CLAUDE_SKILL_ARCHIVE = path.join(REPO_ROOT, "humanizer.skill");

const AGENT_TARGETS = {
  claude: {
    label: "Claude Code",
    globalDir: () => path.join(os.homedir(), ".claude", "skills", SKILL_NAME),
    projectDir: (cwd) => path.join(cwd, ".claude", "skills", SKILL_NAME),
  },
  codex: {
    label: "OpenAI Codex CLI",
    globalDir: () => path.join(os.homedir(), ".codex", "skills", SKILL_NAME),
    projectDir: (cwd) => path.join(cwd, ".codex", "skills", SKILL_NAME),
  },
  cursor: {
    label: "Cursor",
    globalDir: () => path.join(os.homedir(), ".cursor", "skills", SKILL_NAME),
    projectDir: (cwd) => path.join(cwd, ".cursor", "skills", SKILL_NAME),
  },
  windsurf: {
    label: "Windsurf",
    globalDir: () => path.join(os.homedir(), ".codeium", "windsurf", "skills", SKILL_NAME),
    projectDir: (cwd) => path.join(cwd, ".windsurf", "skills", SKILL_NAME),
  },
  opencode: {
    label: "OpenCode",
    globalDir: () => path.join(os.homedir(), ".config", "opencode", "skills", SKILL_NAME),
    projectDir: (cwd) => path.join(cwd, ".opencode", "skills", SKILL_NAME),
  },
  antigravity: {
    label: "Antigravity / Gemini CLI",
    globalDir: () => path.join(os.homedir(), ".gemini", "config", "skills", SKILL_NAME),
    projectDir: (cwd) => path.join(cwd, ".gemini", "skills", SKILL_NAME),
  },
  agents: {
    label: "Universal .agents/skills (Multi-IDE)",
    globalDir: () => path.join(os.homedir(), ".agents", "skills", SKILL_NAME),
    projectDir: (cwd) => path.join(cwd, ".agents", "skills", SKILL_NAME),
  },
};

function printHelp() {
  console.log(`
academic-humanizer-for-research (v0.4.0)
State-of-the-art academic humanizer for research papers, manuscripts, theses,
rebuttals, and NSF/NIH grant proposals.

Usage:
  npx academic-humanizer-for-research [command] [options]

Commands:
  install       Install the skill into coding agent IDE(s) (default)
  uninstall     Remove the skill from coding agent IDE(s)
  list          Show supported coding agent IDEs and install status
  path          Print paths to SKILL.md and humanizer.skill

Options:
  --target, -t <agent>   Target agent(s), comma-separated:
                         ${Object.keys(AGENT_TARGETS).join(", ")}, all
                         (default: claude,agents)
  --all, -a              Install to all supported coding agent IDEs
  --project, -p          Install into current working directory instead of $HOME
  --dry-run              Show what would be copied without writing files
  --help, -h             Show this help message

Examples:
  npx academic-humanizer-for-research
  npx academic-humanizer-for-research install --all
  npx academic-humanizer-for-research install -t claude,cursor,codex
  npx academic-humanizer-for-research install --project -t cursor
  npx academic-humanizer-for-research list
`);
}

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function parseArgs(argv) {
  const args = argv.slice(2);
  let command = "install";
  let targets = ["claude", "agents"];
  let project = false;
  let dryRun = false;

  const positional = [];
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--help" || arg === "-h") {
      printHelp();
      process.exit(0);
    } else if (arg === "--all" || arg === "-a") {
      targets = Object.keys(AGENT_TARGETS);
    } else if (arg === "--project" || arg === "-p") {
      project = true;
    } else if (arg === "--dry-run") {
      dryRun = true;
    } else if (arg === "--target" || arg === "-t") {
      const val = args[++i];
      if (!val) {
        console.error("Error: --target requires a value.");
        process.exit(1);
      }
      if (val === "all") {
        targets = Object.keys(AGENT_TARGETS);
      } else {
        targets = val.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
      }
    } else if (!arg.startsWith("-")) {
      positional.push(arg);
    } else {
      console.error(`Unknown option: ${arg}`);
      process.exit(1);
    }
  }

  if (positional.length > 0) {
    command = positional[0].toLowerCase();
  }

  for (const t of targets) {
    if (!AGENT_TARGETS[t]) {
      console.error(
        `Unknown target "${t}". Valid targets: ${Object.keys(AGENT_TARGETS).join(", ")}, all`
      );
      process.exit(1);
    }
  }

  return { command, targets, project, dryRun };
}

function getDestDir(targetKey, project) {
  const cfg = AGENT_TARGETS[targetKey];
  return project ? cfg.projectDir(process.cwd()) : cfg.globalDir();
}

function main() {
  const { command, targets, project, dryRun } = parseArgs(process.argv);

  if (command === "path") {
    console.log(`SKILL.md:        ${path.join(SOURCE_SKILL_DIR, "SKILL.md")}`);
    console.log(`humanizer.skill: ${CLAUDE_SKILL_ARCHIVE}`);
    console.log(`plugin.json:     ${path.join(REPO_ROOT, ".claude-plugin", "plugin.json")}`);
    return;
  }

  if (command === "list") {
    console.log(`Scope: ${project ? `project (${process.cwd()})` : `global (${os.homedir()})`}\n`);
    for (const [key, cfg] of Object.entries(AGENT_TARGETS)) {
      const dest = getDestDir(key, project);
      const installed = fs.existsSync(path.join(dest, "SKILL.md"));
      const status = installed ? "[installed]" : "[not installed]";
      console.log(`  ${key.padEnd(12)} ${status.padEnd(16)} ${cfg.label} -> ${dest}`);
    }
    return;
  }

  if (command === "install") {
    if (!fs.existsSync(path.join(SOURCE_SKILL_DIR, "SKILL.md"))) {
      console.error(`Error: source skill not found at ${SOURCE_SKILL_DIR}`);
      process.exit(1);
    }

    for (const t of targets) {
      const dest = getDestDir(t, project);
      const label = AGENT_TARGETS[t].label;
      if (dryRun) {
        console.log(`[dry-run] Would install ${label} skill to ${dest}`);
      } else {
        copyDirRecursive(SOURCE_SKILL_DIR, dest);
        console.log(`Installed ${label} skill -> ${dest}`);
      }
    }

    if (!dryRun) {
      console.log(`\nDone! Invoke with /academic-humanizer-for-research in your coding agent.`);
    }
    return;
  }

  if (command === "uninstall") {
    for (const t of targets) {
      const dest = getDestDir(t, project);
      const label = AGENT_TARGETS[t].label;
      if (fs.existsSync(dest)) {
        if (dryRun) {
          console.log(`[dry-run] Would remove ${label} skill at ${dest}`);
        } else {
          fs.rmSync(dest, { recursive: true, force: true });
          console.log(`Removed ${label} skill from ${dest}`);
        }
      } else {
        console.log(`Skipped ${label} (not installed at ${dest})`);
      }
    }
    return;
  }

  console.error(`Unknown command "${command}". Run with --help for usage.`);
  process.exit(1);
}

main();
