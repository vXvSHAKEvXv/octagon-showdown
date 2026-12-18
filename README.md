# Octagon Showdown

An original mixed martial arts card game for the browser. Pick one of four original fighters, fight for position with strikes, takedowns and submissions, and win by knockout, submission or the judges' decision over three rounds. A fight takes about 10 to 15 minutes.

![The four fighters](art/portraits.png)

## Play

Open `index.html` in any modern browser. It is a single self-contained file with no install and no server.

Modes:

- **Versus computer**: pick a fighter and an opponent, or a random one.
- **Two players**: share one screen; a cover screen hides each hand between turns.
- **Tournament**: four fighters, any mix of humans and computer, two semi-finals and a final.

Keyboard: `1`–`7` play a card, `R` rests, `D` redraws a hand with no playable cards, `E` ends a combo, `S` uses your signature, `T` takes the hit, `Enter` starts the next round or dismisses the hand-off cover.

## Rules in brief

- 3 rounds of 12 turns (6 per fighter). Each turn: draw to 7 cards, gain 2 stamina, then play one card, use your signature, or Rest for +3 stamina.
- Positions are Standing, Clinch and Ground (top or bottom). Every card says where it can be played.
- **Reads:** attacks are played face down. The defender sees the odds of what the attacker's deck can throw from that position and commits a reaction (Block, Slip, Counter, Sprawl, Escape) blind. A reaction of the wrong type is wasted.
- **Feints:** fake an attack. A reaction spent on it is wasted and the attacker gains Momentum.
- **Combos:** a card that lands unanswered can be followed by one more card that turn for 1 less stamina (strike into strike or takedown, takedown into strike, feint or position change into strike, takedown or submission).
- If no card in your hand can be played, you may redraw your whole hand. It costs 1 stamina the first time in a round, 2 the second, and so on, and your turn carries on.
- A submission locks a hold: 3 damage at the start of each of the trapped fighter's turns, and a second submission makes them tap.
- Landing attacks builds Momentum. Spend 3 on your fighter's signature move, once per round.
- Rounds are scored on damage plus turns spent on top: 10-9, or 10-8 for a gap of 10 or more.

The full rules, card list and deck lists are in the game's "How to play" panel.

## The fighters

| Fighter | Style | Health | Passive | Signature |
| --- | --- | --- | --- | --- |
| Rafe Castellan "Lightning" | Striker | 44 | Strikes costing 2 or less deal +1 | Thunderclap Spin |
| Bruno Kowal "The Bear" | Wrestler | 46 | Takedowns cost 1 less and deal +2; Ground & Pound +2 | Avalanche Suplex |
| Mika Aoyama "Silk" | Grappler | 35 | Submissions cost 1 less | Python Coil |
| Cass Boone "Ironjaw" | Balanced | 39 | Stamina max 11; +1 Momentum each round | Ironjaw Hurricane |

All fighters, names and artwork are original to this game. Portrait SVGs are in `art/fighters/`.

## Project layout

```
index.html            built game (open this to play)
build.py              rebuilds index.html from src/
src/head.html         page head, styles and colour themes
src/engine.js         rules, cards, fighters, computer opponent, event log
src/art_portraits.js  vector fighter portraits
src/art_stage.js      2D fighter rig and animated octagon driven by engine events
src/app.js            screens, input and game flow
art/                  exported portraits
tests/simulate.js     deck checks and balance simulation (Node)
tests/e2e.js          browser playthrough of every mode (Playwright)
```

## Develop

Edit files in `src/`, then rebuild:

```
python3 build.py
```

Run the checks:

```
node tests/simulate.js        # needs Node 18+
node tests/e2e.js             # needs: npm install playwright && npx playwright install chromium
```

`simulate.js` plays several hundred computer-versus-computer fights and prints win rates per fighter; the balance target is 45–55% for each.
