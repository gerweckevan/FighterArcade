# ⚔️ Solana Fighter  
*A Futuristic Neon Battle Game on the Solana Blockchain*

[![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![NestJS](https://img.shields.io/badge/NestJS-Framework-E0234E?logo=nestjs&logoColor=white)](https://nestjs.com/)
[![Solana](https://img.shields.io/badge/Solana-Web3-9945FF?logo=solana&logoColor=white)](https://solana.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🕹️ Overview

**Solana Fighter** is a full-stack, crypto-integrated arcade game where every battle can earn you real rewards.  
Players connect their Solana wallet, fight futuristic AI or players, and earn SOL through quests and tournaments.

> Built by [Evan Gerweck](https://github.com/gerweckevan) — leveraging the power of **React**, **NestJS**, and **Solana Web3.js**.

---

## 🎥 Demo & Visuals

<div align="center">
  
![Game Preview](docs/screenshot-game.png)  
*In-game arena with neon glow and wallet-connected interface.*

![Home Screen](docs/screenshot-home.png)  
*Home screen features looping `.mov` mascot video.*

🎬 **Watch Mascot Video:** [View Mascot.mov](docs/mascot.mov)

💻 **Live Demo:** [solanafighter.vercel.app](https://solanafighter.vercel.app)

</div>

---

## 💡 Core Features

- 🔗 **Solana Wallet Integration** — Connect Phantom, Solflare, or Ledger
- ⚔️ **Quest System** — Complete missions to earn token rewards
- 🧾 **Proof-of-Play Submission** — Verify victories via wallet signature
- 💸 **Automated Payouts** — Triggered via backend smart contract flow
- 🧠 **AI + PvP Gameplay** — Arcade-style battles with glowing fighter sprites
- 🏆 **Leaderboards & Tournaments** — Entry fees pooled for top performers

---

## 🧩 Tech Stack

| Layer | Technologies |
|-------|---------------|
| **Frontend** | React 18, TypeScript, TailwindCSS, Framer Motion |
| **Backend** | NestJS, TypeORM, PostgreSQL |
| **Blockchain** | Solana Web3.js, Wallet Adapter, SPL Token |
| **Deployment** | Vercel (frontend), Render/Heroku (backend) |
| **Dev Tools** | ESLint, Prettier, GitHub Actions, VS Code |

---

## 🧭 Folder Structure

solana-fighter/
│
├── client/ # React Frontend
│ ├── src/
│ │ ├── components/ # Neon UI, Nav, Toasts
│ │ ├── pages/ # Home, Game, Wallet, Legal
│ │ ├── assets/ # Mascot image + hero .mov
│ │ ├── styles/ # Tailwind + glassmorphism effects
│ │ └── App.tsx
│ └── package.json
│
├── server/ # NestJS Backend
│ ├── src/
│ │ ├── quests/ # Quest creation + validation
│ │ ├── payouts/ # Web3 payouts + signatures
│ │ ├── auth/ # JWT + wallet-based auth
│ │ └── main.ts
│ └── package.json
│
├── docs/ # Screenshots, mascot, marketing
│
└── README.md

yaml
Copy code

---

## ⚙️ Installation & Local Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/gerweckevan/solana-fighter.git
cd solana-fighter
2️⃣ Install Dependencies
Frontend

bash
Copy code
cd client
npm install
Backend

bash
Copy code
cd ../server
npm install
3️⃣ Configure Environment Variables
Backend .env
ini
Copy code
DATABASE_URL=postgresql://user:password@localhost:5432/solfighter
SOLANA_NETWORK=devnet
PRIVATE_KEY=your_solana_private_key
JWT_SECRET=your_secret
Frontend .env
ini
Copy code
VITE_SOLANA_NETWORK=devnet
VITE_API_URL=http://localhost:3000
4️⃣ Run Locally
Backend

bash
Copy code
npm run start:dev
Frontend

bash
Copy code
npm run dev
Then open ➡️ http://localhost:5173

🧪 Game Flow (Game Over → Payout)
Step	Description
1️⃣	Player fights through the stage
2️⃣	POST /quests/submit with proof
3️⃣	Backend verifies proof + signature
4️⃣	Smart contract executes payout
5️⃣	UI shows glowing neon payout toast

💰 Monetization Model
🎟 Entry Fees / Tournament Pools — Players stake SOL to compete

🛒 Microtransactions — Skins, weapons, neon FX, emotes

🪪 NFT Fighters (Planned) — Mint exclusive fighters for premium events

📜 Legal
Players must accept the following before playing:

✅ Terms & Conditions

✅ User Consent & Privacy Notice

✅ EULA & Liability Limitations

Located in client/src/pages/legal/

🧑‍💻 Developer Notes
Keep code clean:

bash
Copy code
npm run lint
npm run format
Build for production:

bash
Copy code
npm run build
🤝 Contributing
Pull requests are welcome!
If you’d like to propose new features or improve payout security, please open an issue first.

🪙 License
MIT License © 2025 Evan Gerweck

🌐 Connect
👨‍💻 Developer: Evan Gerweck
📍 Denver, CO
📧 gerweckevan@gmail.com
🌐 Portfolio
💼 GitHub

Built for gamers. Powered by Solana. Fueled by neon.
