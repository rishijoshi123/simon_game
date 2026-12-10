# Simon Game 🎮

A memory game: watch the colour sequence, repeat it, and see how far you can go.

**Live demo:** https://rishi-simon-game.vercel.app

![Simon Game screenshot](docs/screenshot.png)

## Features

- Classic Simon gameplay: each level adds a new colour to the sequence
- **Win condition**: clear all 5 levels to see a congratulations screen, then choose **Play Again** or **Keep Going** (endless mode)
- **Start button**, so the game can be played on phones and tablets (the original needed a keyboard). Pressing any key still works on desktop
- **High score saved in `localStorage`**: your best score is remembered across visits
- Input is ignored while the next colour is being shown and before the game starts, so stray clicks can't break a round
- Responsive square board (CSS Grid + `aspect-ratio`) that fits any screen
- Sound effects and press animations for each colour, plus a red flash on a wrong move

| Win screen | Mobile |
| --- | --- |
| ![Win screen](docs/screenshot-win.png) | ![Mobile](docs/screenshot-mobile.png) |

## Tech stack

HTML5 · CSS3 (Grid, `clamp()`, `aspect-ratio`) · JavaScript · jQuery 3.7 · Web Storage API

## Run locally

```bash
git clone https://github.com/rishijoshi123/simon_game.git
cd simon_game
npx serve .            # or open index.html in a browser
```

## Project structure

```
simon_game/
├── index.html
├── simon.css
├── simon.js        # game state, sequence, answer checking, high score
├── sounds/         # one mp3 per colour, plus wrong.mp3
└── favicon.svg
```

## How to play

1. Press **Start** (or any key).
2. Watch which button flashes, then tap it.
3. Each level adds one more colour: repeat the **whole** sequence from the beginning.
4. Clear level 5 to win. One wrong press and it's game over.

## What I built / changed

- Wrote the game logic with jQuery: random sequence, answer checking, level progression and restart
- Added the 5-level win screen, and later a "Keep Going" endless mode
- Added a Start button for touch devices, a score display and a persistent high score
- Fixed bugs: clicks before the game started were recorded, the flash animation shifted the layout, and there was a `lass="row"` typo
- Made the layout responsive, used real `<button>`s with labels, and added a favicon and SEO meta tags

## Acknowledgements

Based on the "Simon Game Challenge" from Dr. Angela Yu's [Complete Full-Stack Web Development Bootcamp](https://www.udemy.com/course/the-complete-web-development-bootcamp/) (The App Brewery). Sounds come from the course starter files.

## License

[MIT](LICENSE)
