# Desert Sultan — Game Data

This directory stores **static game configuration only** for the Desert Sultan 4X HTML game.

## Repository and branch
- Repository: `ha0580389-create/ZENO`
- Dedicated branch: `desert-sultan-data`
- Main branch is left unchanged.
- `LEONIDA-HQ` is not used.

## Files
- `data/game-config.v1.json`: bilingual definitions for resources, buildings, troop branches, research, talents, heroes, gear, quests, initial seed values, and world entities.
- `load-config.js`: small read-only browser loader for this JSON file.

## Use
The original HTML remains the game client and retains its embedded WebP art. This repository is a separate configuration source; it does not replace or compress the original game file. The loader is provided separately and should be integrated into the HTML only after a deliberate compatibility test.

Raw JSON URL:
`https://raw.githubusercontent.com/ha0580389-create/ZENO/desert-sultan-data/desert-sultan/data/game-config.v1.json`

## Important security boundary
This repository is public. Do not store player accounts, private saves, passwords, API tokens, or other personal data here. The loader only reads public configuration. Persistent per-player saves require an authenticated server/database; never place a GitHub write token in browser HTML.

## Source notes
The JSON was transcribed from the uploaded source file `desert_sultan_4x_historical_slg.html`. A source note is retained for the visible mismatch in quest q2: the displayed text says 100 troops, while the executable check in the source compares total troops with 220.
