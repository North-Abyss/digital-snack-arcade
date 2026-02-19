# 🕹️ Digital Snack Arcade 🍬

**Insert Coin to Start!**

A lightweight, static web arcade featuring 5 classic games, reworked for a unified experience. Built for college projects, hackathons, or just killing time.

## 🚀 Features
*   **5 Integrated Games**: 2048, Hextris, Clumsy Bird, Pacman, Tetris.
*   **Universal High Score System**: Automatic score submission to Google Sheets (bypassing CORS).
*   **Retro UI**: Unified "Arcade Cabinet" overlay with player tracking and lobby navigation.
*   **Mobile Optimized**: Responsive design for on-the-go gaming.
*   **No Database Required**: Pure HTML/CSS/JS.

---

## 📂 Project Structure
```text
.
├── 2048/               # 2048 Game
├── bird/               # Clumsy Bird (Flappy Bird clone)
├── css/
│   └── style.css       # Lobby Styles
├── hextris/            # Hextris Game
├── js/
│   ├── arcade_ui.js    # Shared UI Overlay
│   └── score_system.js # High Score Submission Logic
├── pacman/             # Pacman Game
├── tetris/             # Canvas Tetris
├── index.html          # Main Lobby
├── setup_games.sh      # Setup Script
└── README.md
```

---

## 🛠️ Setup & Deployment

1.  **Clone the Repo**:
    ```bash
    git clone https://github.com/YOUR_USERNAME/digital-snack-arcade.git
    cd digital-snack-arcade
    ```

2.  **Configure High Scores**:
    *   Create a **Google Form** with 3 Short Answer fields: `UID`, `Game Name`, `Score`.
    *   Get the **pre-filled link**.
    *   Open `js/score_system.js` and update `FORM_ID` and `ENTRY_IDs`.

3.  **Deploy**:
    *   Upload to **GitHub Pages** or any static host.
    *   Play by visiting: `https://your-site.com/?uid=PLAYER1`

---

## 👾 Credits

This project stands on the shoulders of giants. Huge thanks to the open-source creators of the original games:

*   **2048**: [gabrielecirulli/2048](https://github.com/gabrielecirulli/2048) (MIT)
*   **Hextris**: [Hextris/hextris](https://github.com/Hextris/hextris) (MPL 2.0)
*   **Clumsy Bird**: [ellisonleao/clumsy-bird](https://github.com/ellisonleao/clumsy-bird) (MIT)
*   **Pacman**: [daleharvey/pacman](https://github.com/daleharvey/pacman) (MIT)
*   **Canvas Tetris**: [dionyziz/canvas-tetris](https://github.com/dionyziz/canvas-tetris) (MIT)

*Modifications for high score integration and unified UI were made for this project.*

---

**Ready Player One?**
