# CC104-BSIT-DA-2-1-Group8-Tower-Of-Hanoi

Day 1: committed html and js files. No features yet, just columns with numbers on top of them, cant be moved or anything. Css style applied.

Day 2: commited html and js files. Click to move, simple instruction, and counter implimented. bugs found, to be fixed. Css style still not updated, waiting for group member. Css style applied.

Day 3: commited html and js files. Fixed the backwards disk rule, fixed empty-tower bug, added reset function, win check, error messages, added a reset button and a move target display. Css style applied.

Day 4: gave the game a full visual redesign (phone-frame look, scenery, new UI panels) and replaced the alert-based win popup with a proper win banner, while fixing the post-win lockout and reset bugs. Css style applied, a bit late.

Day 5: implemented Drag and drop. game on phone stil doesn't work and other noteable bugs. Overnight at a group member's house, decided to upload all files on one account.

Day 6: Implemented a lot of stuff like an overlay, other additions are already in commit message for each file. Another Overnight session, upload on one account.

Day 7:  Fixed the reset button to go back to intro, added credits and improved intro visuals. fixed visuals for phones specially small devices. A left over debug console was removed. All major bugs fixed.


# Tower of Anloy

**Pangasinan State University — Bayambang Campus**
**CC104 - Data Structures and Algorithm**
**Group 8 — BSIT DA 2-1**

| | |
|---|---|
| **Course** | CC104 - Data Structures and Algorithm |
| **Section** | BSIT DA 2-1 |
| **Group No.** | 8 |
| **Members** | Camacho, Ferdinand C.; Baniqued, Ezekiel S.; Del Rosario, Mark Anthony P.; Cardenas, Jeshua DV. |
| **Submitted to** | Jackson S. Soriano, MIT |
| **Date** | December 14, 2026 |

A mobile-style, drag-and-drop Tower of Hanoi game built with HTML, CSS, and JavaScript (jQuery).

---

## Group Members

- Camacho, Ferdinand C.
- Baniqued, Ezekiel S.
- Del Rosario, Mark Anthony P.
- Cardenas, Jeshua DV.

## Screenshots

| Intro screen | Start of a game |
|---|---|
| ![Intro screen](screenshots/01-intro-screen.png) | ![Start of a game](screenshots/02-start-of-game.png) |

| Dragging (legal drop, gold) | Dragging (illegal drop, red) |
|---|---|
| ![Dragging legal drop](screenshots/03-dragging-legal-drop.png) | ![Dragging illegal drop](screenshots/04-dragging-illegal-drop.png) |

| Illegal move message | Solved in 7 moves |
|---|---|
| ![Illegal move message](screenshots/05-illegal-move-message.png) | ![Solved in 7 moves](screenshots/06-solved-in-7-moves.png) |

## Gameplay Instructions

**Goal:** move all three disks from Pillar A to Pillar C (the goal tower) in as few moves as possible. The fewest possible is **7**.

### Rules

1. Only one disk can be moved at a time.
2. Only the **top** disk of a pillar can be picked up.
3. A larger disk can never be placed on top of a smaller one.

### Controls

1. Press **Play** on the title screen.
2. Press (or touch) the top disk of a pillar and hold.
3. Drag it over another pillar. The pillar glows gold if the drop is legal and red if it isn't.
4. Release to drop. Releasing on an illegal pillar shows an error message and the disk stays where it was. Releasing on its own pillar or on empty space cancels the move without counting it.
5. The big number at the top is your move count. When all disks reach Pillar C, a banner shows your final score and a Play again button.
6. The ⟲ button (top right) resets the game and returns to the title screen.

## Data Structures

**Stacks (arrays).** Each pillar is a JavaScript array used as a stack, and the three pillars are held in one object:

```js
let towers = { A: [3, 2, 1], B: [], C: [] };
```

- Index 0 is the bottom of the pillar; the last element is the top disk, the only one that can be moved.
- Disk size is stored as a number (3 = largest, 1 = smallest), so the "no larger disk on a smaller one" rule is a single number comparison.
- `push` and `pop` add and remove the top disk, giving LIFO behaviour that matches the physical puzzle.

**Drag state object.** While a disk is being dragged, a single object holds everything about the drag, and is `null` the rest of the time:

```js
drag = { pointerId, fromTower, size, diskEl, ghost, offsetX, offsetY, overTower };
```

Other state: `moveCount` (number) and `gameWon` (boolean, locks the board after a win).

## Algorithms

| Algorithm | How it works | Cost |
|---|---|---|
| Move validation | A move is legal only if the destination pillar is empty or its top disk is larger than the disk being moved (`movingDisk > targetTop` is rejected). | O(1) |
| Peek / pop / push | `peek` reads the last element of a pillar's array without removing it. A legal move pops the source and pushes onto the destination. | O(1) |
| Win check | After each move, the game is won when `towers.C.length === 3`. | O(1) |
| Drop-target detection (hit testing) | On every pointer move, `document.elementFromPoint(x, y)` finds the element under the pointer and `closest('.tower')` walks up to its pillar. The floating "ghost" disk has `pointer-events: none` so it never blocks this lookup. | O(1) per event |
| Render | Every pillar is cleared and its disks rebuilt from the arrays. Each disk's bottom offset is `BASE_OFFSET + index × (DISK_PIXEL_HEIGHT + DISK_GAP)`, so stacking order follows array order. | O(n) disks |
| Optimal move count | The minimum number of moves for n disks is 2ⁿ − 1, which is 7 for 3 disks. The game displays this as a fixed "Best possible" value. It does not compute a solution. | – |

## Key Functions (script.js)

| Function | Purpose |
|---|---|
| `peek(towerId)` | Returns the top disk of a pillar, or `null` if it is empty. |
| `render()` | Rebuilds all disks on screen from the `towers` arrays, marks each pillar's top disk as grabbable (`is-top`), and updates the move counter. |
| `attemptMove(fromId, toId)` | Validates the move, then pops/pushes the disk, increments `moveCount`, checks for a win, and re-renders. Shows an error message instead if the move is illegal. |
| `winGame()` | Sets `gameWon`, shows the win banner with the final move count. |
| `resetGame()` | Restores the starting arrays, clears the counter and banner, and returns to the title screen. |
| `startDrag(event, towerId, diskEl)` | Picks up a disk: creates the floating ghost copy, hides the real disk, and starts listening for pointer movement. |
| `towerUnderPoint(x, y)` | Returns which pillar (A, B, C or null) is under a screen position. |
| `onDragMove(e)` | Moves the ghost with the pointer and highlights the pillar underneath gold (legal) or red (illegal). |
| `onDragEnd(e)` / `onDragCancel(e)` | Drops the disk and calls `attemptMove`, or cancels the drag. Both use `endDrag()` for shared cleanup. |
| `clearTowerHighlights()` / `setMessage(text, type)` | UI helpers for pillar highlights and the status message (error / success). |

Input uses Pointer Events, so the same code handles mouse, touch and pen.

## Launch Instructions

No build step or install is needed.

**Open the file:** double-click `index.html` to open it in a modern browser (Chrome, Edge, Firefox, Safari).

### Files

| File | Contents |
|---|---|
| `index.html` | Page structure: phone frame, scene, pillars, intro overlay, win banner |
| `style.css` | Theme colours, scenery, disks, highlights, intro screen |
| `script.js` | All game logic and drag-and-drop |

To play on a phone, serve the folder from your computer (Option 2) and open `http://<your-computer-ip>:8000` from a phone on the same Wi-Fi.
