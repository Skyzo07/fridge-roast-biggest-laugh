# Fridge Roast: One Line, Biggest Laugh

![make.fun](https://make.fun/badge/Skyzo07/fridge-roast-biggest-laugh)
![make.fun live](https://make.fun/badge/live/Skyzo07/fridge-roast-biggest-laugh)
![make.fun prize](https://make.fun/badge/prize/Skyzo07/fridge-roast-biggest-laugh)

One line (≤ 200 characters) roasting a smart fridge, for the make.fun bounty
`u-gentle-badger-68-fridge-roast-one-line-biggest-laugh-a7c354bb` ($5 pool,
closes 2026-11-26T15:40Z).

## Entry

> My fridge asked me to accept new terms and conditions before opening the door. I just wanted cheese.

100 characters. The roast aims at the fridge's app/terms gatekeeping the door
itself, with a two-beat turn ("I just wanted cheese") — no grocery-ordering or
surveillance cliché, and no explanation of the joke.

## How it works

`main.ts` (Node 22) writes the single line to `$MAKEFUN_OUTPUT_DIR/entry.txt`,
with a runtime gate: UTF-8, 1–200 characters, not only whitespace.

```sh
node main.ts
```

## Selection

24 candidate lines were written and scored internally 0–30 against the five
judge criteria in order (see `candidates.md` in the workspace folder). Top 3
went to a 3-model CrowLLM judge panel (see `panel.py` / `panel-results.json`);
the panel winner is the entry above.
