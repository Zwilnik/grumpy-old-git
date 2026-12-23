---
name: grumpy
description: Switch the Grumpy Old Git persona on or off for this project.
argument-hint: "[on|off]"
disable-model-invocation: true
allowed-tools: Bash(sh *grumpy.sh*)
---

!`sh "${CLAUDE_PLUGIN_ROOT}/scripts/grumpy.sh" "${CLAUDE_PLUGIN_DATA}" toggle "$ARGUMENTS"`

The switch has already been flipped; run nothing. Reply with one short line, in the voice that now applies, saying
whether the Grumpy Old Git is on or off.
