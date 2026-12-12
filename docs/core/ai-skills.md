---
title: AI Skills
description: Install the FludeX skills for Claude Code and Codex in your Unity project.
---

# AI Skills

FludeX 1.9.0 includes skills for Claude Code and Codex. These skills give your AI agent instructions for FludeX tasks. The agent can help you set up FludeX, add widgets, and write custom modules. The skills also cover triggers, project defaults, data storage, notifications and haptics.

## Install the Skills

1. In Unity, open **Window → FludeX → Settings → Core**.
2. In **AI Skills**, select **Install**.
3. Open Claude Code or Codex from the Unity project folder.
4. Ask the agent to do a FludeX task.

FludeX installs both sets of skills in your project. Claude Code uses `.claude/skills/`. Codex uses `.agents/skills/`. If the agent does not show the skills, start a new session from the Unity project folder.

Try one of these requests.

- “Add a button to spawn an enemy on my FludeX Playground page. Ask for confirmation before spawning the enemy.”
- “Show me how to change the default FludeX trigger for this project.”

## Update or Remove Skills

- Select **Update** to get the latest skills. FludeX keeps files that you changed. It adds the Codex skills if you installed only the Claude Code skills before.
- Select **Remove** to delete the copies that FludeX installed. If you changed a copy, FludeX asks you to confirm before it deletes the files.

The Unity Console can show a message when new skills are available. Open **AI Skills** and select **Install** or **Update**.

See the [FludeX 1.9.0 changelog](./changelog#_1-9-0) for the other changes in this version.
