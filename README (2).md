# ❌⭕ Tic-Tac-Toe

A polished, editorial-styled Tic-Tac-Toe game with two-player and AI modes — built with pure HTML, CSS, and JavaScript.

---

## ✨ Features

- 👥 **Two-player** local PvP mode
- 🤖 **vs AI** mode — powered by the **Minimax algorithm** (unbeatable)
- 📊 **Live scoreboard** — persists wins and draws across multiple games
- 🎬 **Animated** cell marks with pop-in effect and winner highlight pulse
- ⏳ **"AI thinking"** indicator with animated bouncing dots
- 📱 Fully **responsive** — works on mobile and desktop

---

## 🗂️ File Structure

```
tictactoe/
├── index.html       # Markup & layout
├── css/
│   └── style.css    # All styles, themes, animations
└── js/
    └── app.js       # Game logic, AI (Minimax), state management
```

---

## 🚀 Usage

```bash
# No build step — just open in your browser
open index.html
```

---

## 🧠 How the AI Works

The AI uses the **Minimax algorithm** — a recursive decision-tree search that evaluates every possible game outcome.

```
minimax(board, depth, isMaximizing)
  → if terminal: return score (10 - depth for win, -10 + depth for loss, 0 for draw)
  → else: recurse over all empty cells, pick max (AI) or min (player)
```

**Depth adjustment** (`10 - depth`) makes the AI prefer faster wins and slower losses, resulting in optimal play every time. The AI as O is **mathematically unbeatable** — the best outcome a human can achieve is a draw.

---

## 🎨 Design

- **Theme:** Warm editorial / newspaper aesthetic
- **Fonts:** [Syne](https://fonts.google.com/specimen/Syne) (display) + [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (data/status)
- **Colors:** Parchment `#f5f0e8` background, crimson X `#c0392b`, navy O `#1a5276`
- **Background:** Subtle CSS grid pattern via `linear-gradient`

---

## 🔧 Customization

Edit the CSS variables in `css/style.css`:

```css
:root {
  --x-color: #c0392b;   /* X player color */
  --o-color: #1a5276;   /* O player color */
  --accent:  #e67e22;   /* Win highlight */
  --bg:      #f5f0e8;   /* Background parchment */
}
```

To adjust AI difficulty, modify the depth penalty in `js/app.js`:
```js
// Higher depth penalty = AI plays more aggressively fast
if (w) return isMax ? -10 + depth : 10 - depth;
```

---

## 📄 License

MIT — see [LICENSE](../LICENSE)
