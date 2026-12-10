<!-- Header banner in the app's own colors (#8B575C → #C98986) -->
<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:8B575C,100:C98986&height=220&section=header&text=Fitlocker&fontSize=80&fontColor=ffffff&fontAlignY=38&desc=Fits.%20Everywhere.&descAlignY=58&descSize=22&animation=fadeIn" alt="Fitlocker" width="100%">
</p>

<p align="center">
  <b>A social app for sharing outfits.</b><br>
  Post your fits, follow people with great style and see what's trending.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Nuxt_4-002E3B?style=for-the-badge&logo=nuxt.js&logoColor=%2300DC82" alt="Nuxt">
  <img src="https://img.shields.io/badge/Vue_3-%2335495e.svg?style=for-the-badge&logo=vuedotjs&logoColor=%234FC08D" alt="Vue">
  <img src="https://img.shields.io/badge/MySQL-4479A1.svg?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL">
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" alt="JWT">
  <img src="https://img.shields.io/badge/status-in_development-C98986?style=for-the-badge" alt="Status: in development">
</p>

<p align="center">
  <a href="#-screenshots">Screenshots</a> •
  <a href="#-features">Features</a> •
  <a href="#%EF%B8%8F-tech-stack">Tech Stack</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#%EF%B8%8F-roadmap">Roadmap</a>
</p>

<img src="https://capsule-render.vercel.app/api?type=rect&color=0:8B575C,100:C98986&height=4" width="100%">

## 📸 Screenshots

<!-- Put screenshots in a "screenshots" folder in this repo. A GIF of you clicking through the app looks best. -->
<p align="center">
  <img src="screenshots/home.png" width="49%" alt="Home page">
  <img src="screenshots/profile.png" width="49%" alt="Profile page">
</p>

## ✨ Features

| | Feature | |
|:-:|---|:-:|
| 🔐 | **Accounts.** Register and log in. Passwords are hashed with bcrypt and sessions use JWT. | ✅ |
| 👤 | **Profiles.** Profile picture, bio, likes and followers. | ✅ |
| 🔥 | **Trending.** The fits getting the most attention right now. | 🚧 |
| ❤️ | **Most liked.** The all-time favourite fits. | 🚧 |
| 🔎 | **Search.** Find people and outfits. | 🚧 |
| 📝 | **Posts.** Every fit gets its own page. | 🚧 |

<sub>✅ done · 🚧 in progress</sub>

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| **Frontend** | Nuxt 4, Vue 3, Vue Router |
| **Backend** | Nuxt server API routes (Nitro) |
| **Database** | MySQL (`mysql2`) |
| **Auth** | `bcrypt` for password hashing, `jsonwebtoken` for sessions |

## 🚀 Getting Started

### 1. Install

```bash
git clone https://github.com/vojtaucz/Fitlocker.git
cd Fitlocker
npm install
```

### 2. Set up the database

You need MySQL running on `localhost:5050` with a database called `fitlockerdtb`:

```sql
CREATE DATABASE fitlockerdtb;
USE fitlockerdtb;

CREATE TABLE users (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  name     VARCHAR(50)  NOT NULL UNIQUE,
  email    VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);
```

### 3. Add a `.env` file

```env
JWT_SECRET=put-any-long-random-string-here
```

### 4. Run it

```bash
npm run dev
```

Then open **http://localhost:3000** 🎉

<details>
<summary><b>📁 Project structure</b></summary>

```
Fitlocker/
├── app/
│   ├── components/   # login, mainpage and profile components
│   ├── middleware/   # checks that the user exists
│   ├── pages/        # home, login, register, users/[user], posts/[post]
│   └── assets/css/   # global styles
├── server/
│   ├── api/          # login, adduser, listofusersnames
│   └── dtb/          # MySQL connection
└── nuxt.config.ts
```

</details>

## 🗺️ Roadmap

- [x] Registration and login with hashed passwords
- [x] Profile pages
- [x] Uploading fits
- [x] Likes and follows
- [x] Search (Kinda)
- [ ] Trending and Most liked feeds
- [ ] Deploy online

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:C98986,100:8B575C&height=120&section=footer" width="100%">
</p>

<p align="center">Made by <a href="https://github.com/vojtaucz">vojtaucz</a> · <a href="https://vojtechusela.xyz">vojtechusela.xyz</a></p>
