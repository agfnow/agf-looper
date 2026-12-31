# agf-looper 10.0.0

An optional standalone skill for preparing, running and resuming parallel tasks. It integrates results serially with Git.

## Manual installation

Use Node.js 20+ and Git. Run `npx skills add agfnow/agf-looper --skill agf-looper` or copy [skills/agf-looper](skills/agf-looper/) with its hidden assets into your project's `.agents/skills/` for Codex or `.claude/skills/` for Claude Code. Restart the host.

Start with `prepare-tasks <request>` to review plans before authorizing execution with `run-tasks`. Check worker access and Git permissions first. See [coordination and recovery](skills/agf-looper/references/coordinator.md). Run `npm test` in the skill directory to check the package.

On macOS, use a physical temporary directory for tests. Run `TMPDIR="$(cd "$TMPDIR" && pwd -P)" npm test` if your temporary path begins with the `/var` symlink.

Install updates manually from this repository. The Agentflow core ZIP does not contain agf-looper.

## 手動安裝

需要平行處理任務時，請先備妥 Node.js 20 以上版本與 Git，依上方指令安裝並重新啟動主機。先用 `prepare-tasks` 準備計畫，確認代理與 Git 權限後再用 `run-tasks` 執行。[Agentflow](https://github.com/agfnow/agentflow) 不會自動安裝這個技能。
