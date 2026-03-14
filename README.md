# OPERON One — Multi-Role Authentication

A production-ready **multi-role login and signup** interface for the OPERON One SaaS platform, built for Indian small and medium businesses.

---

## Live Preview

> Deploy on Vercel and paste your link here:
> `https://your-project.vercel.app`

---

## Screenshots

| Home | Admin Login | Employee Login | Sign Up |
|------|-------------|----------------|---------|
| Role selector screen | OTP-based admin login | Business ID + password | 3-step signup flow |

---

## Features

- **Home Page** — Role selector to choose Admin or Employee
- **Admin Login** — Mobile OTP verification flow
- **Employee Login** — Business ID + mobile + password with 2FA OTP
- **Sign Up** — 3-step wizard (Personal Info → Business Setup → OTP Verify)
- **Password strength indicator** — Live bar while typing
- **Show / Hide password** — Clean SVG eye icon toggle
- **OTP input** — 6 individual boxes with auto-focus and backspace support
- **Form validation** — Inline error messages on all fields
- **Toast notifications** — Auto-dismiss bottom-right alerts
- **Success screen** — Animated progress bar on login success
- **Fully responsive** — Works on mobile and desktop

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Build Tool | Vite |
| Styling | Inline CSS (no external UI library) |
| Icons | Inline SVG (no icon library needed) |
| Fonts | Google Fonts — Inter + Sora |

---

## Project Structure

```
Operonauth/
├── src/
│   ├── OperonAuth.jsx    ← All auth pages in one file
│   └── App.jsx           ← Entry point
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites
- Node.js (v18 or above) — download at [nodejs.org](https://nodejs.org)
- Git — download at [git-scm.com](https://git-scm.com)

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/HarishRosan05/Operonauth.git
```

**2. Navigate into the project**
```bash
cd Operonauth
```

**3. Install dependencies**
```bash
npm install
```

**4. Start the development server**
```bash
npm run dev
```

**5. Open in browser**
```
http://localhost:5173
```

---

## Demo Credentials

| Field | Value |
|-------|-------|
| OTP (any screen) | `123456` |
| Business ID | Any value e.g. `BIZ-123456` |
| Password | Any value |

---

## Pages

### Home
- Role selection screen
- Navigate to Admin Login, Employee Login, or Sign Up

### Admin Login
- Enter mobile number → receive OTP
- Verify OTP → access admin workspace

### Employee Login
- Enter Business ID + mobile + password
- Two-factor OTP verification

### Sign Up — 3 Steps
- **Step 1** — First name, last name, mobile, email, password
- **Step 2** — Business name, type, state, PIN code, GST number
- **Step 3** — OTP verification to activate account

---

## Deployment

### Deploy on Vercel (recommended — free)

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **Add New Project**
3. Select **Operonauth** repository
4. Click **Deploy**
5. Your live URL will be ready in ~2 minutes

### Deploy on Netlify (alternative — free)

1. Go to [netlify.com](https://netlify.com)
2. Click **Add new site** → **Import from Git**
3. Connect GitHub → select **Operonauth**
4. Set build command: `npm run build`
5. Set publish directory: `dist`
6. Click **Deploy site**

---

## Contributing

1. Fork the repository
2. Create a new branch
```bash
git checkout -b feature/your-feature-name
```
3. Make your changes and commit
```bash
git commit -m "Add your feature"
```
4. Push to your branch
```bash
git push origin feature/your-feature-name
```
5. Open a **Pull Request**

---

## Author

**HarishRosan05**
- GitHub: [@HarishRosan05](https://github.com/HarishRosan05)

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

## Related

- [OPERON One Project Document](./OPERON_One_Blueprint.pdf)
- Built as part of the **OPERON One** SaaS platform for Indian SMBs
