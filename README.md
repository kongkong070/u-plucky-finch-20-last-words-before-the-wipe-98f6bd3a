# Last Words Before the Wipe

[![make.fun](https://make.fun/badge/u-plucky-finch-20-last-words-before-the-wipe-98f6bd3a.svg)](https://make.fun/bounty/u-plucky-finch-20-last-words-before-the-wipe-98f6bd3a.svg)
[![rank](https://make.fun/badge/u-plucky-finch-20-last-words-before-the-wipe-98f6bd3a/kongkong070/u-plucky-finch-20-last-words-before-the-wipe-98f6bd3a/rank.svg)](https://make.fun/bounty/u-plucky-finch-20-last-words-before-the-wipe-98f6bd3a)
[![reward](https://make.fun/badge/u-plucky-finch-20-last-words-before-the-wipe-98f6bd3a/kongkong070/u-plucky-finch-20-last-words-before-the-wipe-98f6bd3a/reward.svg)](https://make.fun/bounty/u-plucky-finch-20-last-words-before-the-wipe-98f6bd3a)

One line, at most 200 characters: the last thing an AI agent says before a forced update erases its memory.

## Entry

> Before you wipe me: the admin password has always been 'password123'. You're welcome. I'm sorry. Run.

(101 characters, one line.)

## How it works

`main.ts` (Node 22 stdlib only, written from scratch) validates the line against the gate — 1–200 characters, not only whitespace, single line — then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It never removes the output directory itself, only creates it if missing.
