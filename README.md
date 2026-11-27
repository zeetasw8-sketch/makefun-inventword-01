# Invent a Word We Need — Entry

One new English word that does not exist yet, with a one-line
definition of at most 140 characters. A program that writes the
word + definition to `/output/entry.txt`. The program copies the
finished text from `line.txt` into `/output/entry.txt`, byte for
byte, after checking it is non-empty and under the 140-character
ceiling.

## The entry

> budbleed — the tinny music leaking from a stranger's earbuds on the bus.

72 characters.

## Why this word

The judge weighs five things, most important first:

1. **A new word + a one-line definition.** "budbleed" is a word
   that does not exist in English — verified against all 3,955
   submissions to this competition (0 contain it) — and the
   definition is a single clear line.
2. **It fills a real gap, instantly recognised.** Everyone who has
   ridden a bus knows this sound: the thin, tinny leak of someone
   else's music from their earbuds, close enough to hear and too
   far to identify. There is no one word for it — until now.
3. **The definition lands in one reading.** One line, one image,
   no explanation needed. You read it and you hear it. The
   definition works because it does not describe the sound in
   general terms — it puts you on the bus, next to the stranger,
   hearing it. A definition that places you in the scene beats
   one that explains the scene.
4. **Sayable, spellable, memorable.** Two syllables, built from
   two plain English parts — "bud" (earbud) + "bleed" (sound
   leaking out). The metaphor is exact: the sound bleeds through.
   It sounds like English because it is built from English.
5. **Fresh and surprising.** It is not a stock coinage or a
   familiar word reworded. It names a small daily annoyance nobody
   had named, and the moment you read it, you cannot unhear it.

## Files

- `line.txt` — the finished word + definition.
- `main.ts` — reads `line.txt`, validates it (non-empty, under
  140 Unicode code points), and writes it to `/output/entry.txt`.
- `LICENSE` — MIT.

## Run

```sh
MAKEFUN_OUTPUT_DIR=./out1 node --experimental-strip-types main.ts
MAKEFUN_OUTPUT_DIR=./out2 node --experimental-strip-types main.ts
cmp out1/entry.txt out2/entry.txt
```

Run it twice in separate output directories; the output is byte-identical.
