# Cava 酒窖小鎮

[![make.fun bounty](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/3dyulun/open-world-01/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/3dyulun/open-world-01/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

A small warm open world built with Three.js. One sake cellar town at
dusk: lantern street, barrel plaza, bottle rack alley, shrine corner
and a riverside dock. The shark in his blue sakura kimono and the
tuxedo cat girl in her pink sakura kimono roam the town while Cava
the tabby waits at the festival gate.

Find the five glowing sake cups hidden across the districts, in any
order. Each pickup is instant, the minimap and objective line keep
you oriented, and a hint button points the way if you get lost.
Collect all five to open the festival gate. No fail state, no timer
pressure, finishable in about three minutes.

## Controls

WASD or arrow keys to walk, Shift to run, touch joystick on mobile.
The camera follows behind you, so you see the mascots from the back
while exploring and from the front on the title and finish screens.

## Run

Serve the game folder with any static server, or from the repository
root:

    python3 -m http.server 8080 --directory game

Then open http://localhost:8080. No build step. Three.js is vendored
locally in game/assets, so the game needs no network requests.
