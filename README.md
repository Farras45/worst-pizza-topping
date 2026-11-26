# The Worst Pizza Topping

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/competitions/u-motasimfuad-the-worst-pizza-topping-062c6893?ref=5pr0457j)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](main.ts)

One funny line pitching the worst pizza topping we could invent — for the
[make.fun bounty "The Worst Pizza Topping"](https://make.fun/competitions/u-motasimfuad-the-worst-pizza-topping-062c6893?ref=5pr0457j) ($2, closes 27 Nov 2026 03:50 WIB).

## Entry

> Our Brussels-sprout pizza: Dad hid one slice under his napkin, the dog buried it in the yard, and it sprouted again by Tuesday.

127 characters — inside the gate's 1–200 characters. Three beats, a specific
noun in every beat, and a punch that adds a new fact instead of restating the
setup: the buried topping comes back.

## Run

```sh
node main.ts   # writes the line to /output/entry.txt
```

`main.ts` checks the line against the gate (1–200 chars, single non-blank
line) before writing, and fails loudly instead of producing an invalid entry.
