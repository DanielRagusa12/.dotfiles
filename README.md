# dotfiles

Machine and shell configuration, managed by [chezmoi](https://www.chezmoi.io/) in symlink mode (`mode = "symlink"` in `~/.config/chezmoi/chezmoi.toml`). Most managed files in the home directory are links back into this folder, so an edit here is live as soon as it's saved. New or deleted files take effect after `chezmoi apply`.

## What's here

| Source | Target | What it is |
| --- | --- | --- |
| `dot_zshrc`, `dot_bashrc`, `dot_nanorc` | `~/.zshrc`, `~/.bashrc`, `~/.nanorc` | Shell and editor |
| `dot_config/hypr`, `uwsm`, `waybar`, `rofi`, `wallust` | `~/.config/…` | Hyprland desktop, bar, launcher and colours |
| `dot_config/kitty`, `nvim`, `private_Code - OSS` | `~/.config/…` | Terminal and editors |
| `dot_config/systemd/user` | `~/.config/systemd/user` | User services, such as the SSH agent |
| `dot_config/voxtype`, `opencode` | `~/.config/…` | Dictation and OpenCode settings |

## What isn't here

- **Anything AI.** Skills, extensions and the shared agent instructions live in `~/Projects/recipi`, which installs itself with `./tools/install`. Harness folders (`~/.pi`, `~/.agents`, `~/.claude`, `~/.codex`) are in `.chezmoiignore`, and `.gitignore` blocks `dot_pi/`, `dot_agents/`, `dot_claude/` and `dot_codex/` from being added here.
- **Secrets and machine state.** Credentials, histories, caches and application data are listed in `.chezmoiignore`.

## New machine

```sh
chezmoi init <this repo>
chezmoi diff     # review first
chezmoi apply
```

Then clone recipi to `~/Projects/recipi` and run its `./tools/install` for the AI setup.

This repo is public; see `AGENTS.md` for the rules before committing.
