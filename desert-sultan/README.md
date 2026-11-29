# Desert Sultan — Game Data

This directory stores **static game configuration only** for the Desert Sultan 4X HTML game.

## Repository and branch
- Repository: `ha0580389-create/ZENO`
- Dedicated branch: `desert-sultan-data`
- The repository's `main` branch is unchanged.
- The `LEONIDA-HQ` repository was not used or modified.

## Files
- `data/game-config.v1.json`: bilingual definitions for resources, buildings, troop branches, research, talents, heroes, gear, quests, initial seed values, and world entities.
- `load-config.js`: read-only browser loader for this JSON file.
- The connected HTML copy calls the same loader logic at startup. The original uploaded HTML is kept unchanged, including embedded WebP artwork. The connected copy keeps the embedded data as an offline fallback and does not overwrite an existing local player save.

## Raw JSON URL
`https://raw.githubusercontent.com/ha0580389-create/ZENO/desert-sultan-data/desert-sultan/data/game-config.v1.json`

## Security boundary
This repository is public. Do not store player accounts, private saves, passwords, API tokens, or other personal data here. The loader reads public configuration only. Per-player cloud saves require a protected backend/database; never place a GitHub write token in browser HTML.

## Source notes
The JSON was transcribed from the uploaded source file `desert_sultan_4x_historical_slg.html`. Quest q2 retains the original implementation detail: its displayed text says 100 troops, while its executable condition checks whether total troops are at least 220.
