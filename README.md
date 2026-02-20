# ⚡ ZIP URL — URL Shortener

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![MongoDB](https://img.shields.io/badge/MongoDB-green?style=for-the-badge&logo=mongodb)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-blue?style=for-the-badge&logo=tailwindcss)

> Fast, free, and simple URL shortener. Turn long messy links into clean, shareable short URLs in seconds — no sign-up required, no hidden fees.

---

## 🚀 Features

- 🔗 Shorten any long URL instantly
- ✏️ Choose your own custom short text
- 📋 One-click copy to clipboard
- 🗄️ Stores URLs in MongoDB
- 🔁 Redirects seamlessly to original URL
- 🎨 Beautiful neon black UI
- 💸 Completely free — no sign-up required

---

## 🛠️ Tech Stack

| Technology | Usage |
|-----------|-------|
| Next.js 15 | Frontend & API Routes |
| MongoDB | Database |
| Tailwind CSS | Styling |
| Vercel | Deployment |

---

## 📦 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/awais4212/url_shortener.git
cd url_shortener
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root directory:

```env
MONGODB_URI=your_mongodb_connection_string
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
url_shortener/
├── app/
│   ├── [shorturl]/
│   │   └── route.js       # Redirect handler
│   ├── api/
│   │   └── generate/
│   │       └── route.js   # POST - Save URL to DB
│   ├── about/
│   │   └── page.js        # About page
│   ├── contact/
│   │   └── page.js        # Contact page
│   ├── Component/
│   │   ├── Navbar.js
│   │   └── Footer.js
│   ├── layout.js
│   └── page.js            # Homepage
├── lib/
│   └── mongodb.js         # MongoDB connection
├── .env.local
└── README.md
```

---

## 🔧 How It Works

1. User enters a long URL and a preferred short text
2. Clicks **Shorten** — sends a POST request to `/api/generate`
3. URL is saved in MongoDB with the short text
4. When someone visits `yourdomain.com/shorttext` — the app finds the URL in MongoDB and redirects

---

## 🌐 Live Demo

Coming soon...

---

## 👨‍💻 Author

**Awais**
GitHub: [@awais4212](https://github.com/awais4212)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
