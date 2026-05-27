# GenZ Institute

A modern full-stack learning project built with **React**, **Vite**, **Tailwind CSS**, and **Firebase**. Practice real-world skills: Authentication, Firestore, Storage, protected routes, CRUD, and real-time syncing.

> **Tagline:** Learn. Build. Grow.

---

## Features

- Email Magic Link authentication (passwordless)
- Google Sign-In with popup
- Protected routes with auto-login persistence
- Student registration with profile photo upload
- Firebase Storage for images
- Firestore real-time student list
- Search and filter (course, semester)
- Edit / Delete own entries only
- User profile page
- Dark / Light mode toggle
- Toast notifications, loading skeletons, Framer Motion animations
- Responsive sidebar + mobile menu
- Online / offline status indicator

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React + Vite | Frontend framework & build tool |
| Tailwind CSS v4 | Styling |
| Firebase v9+ Modular SDK | Auth, Firestore, Storage |
| React Router DOM | Routing |
| Framer Motion | Animations |
| React Icons | Icons |

---

## Quick Start

### 1. Clone or open the project

```bash
cd GenZInstitute
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start development server

```bash
npm run dev
```

Open the URL shown in your terminal (usually `http://localhost:5173`).

### 4. Build for production

```bash
npm run build
npm run preview
```

---

## Firebase Setup (Required)

This project uses the Firebase project **`genzinstitute-d3f05`**. Configuration is in `src/firebase.js`.

### Step 1: Enable Authentication

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project **genzinstitute-d3f05**
3. Open **Authentication** → **Sign-in method**
4. Enable:
   - **Email/Password** → turn on **Email link (passwordless sign-in)**
   - **Google** → enable and set support email

### Step 2: Authorized Domains

Under **Authentication** → **Settings** → **Authorized domains**, add:

- `localhost`
- Your production domain (e.g. `your-app.web.app`)

### Step 3: Create Firestore Database

1. Open **Firestore Database**
2. Click **Create database**
3. Start in **test mode** for learning (then apply security rules below)
4. Choose a region close to you

### Step 4: Enable Storage

1. Open **Storage**
2. Click **Get started**
3. Use default rules for learning, then apply `storage.rules.example`

### Step 5: Apply Security Rules

Copy rules from these files into Firebase Console:

- **Firestore:** `firestore.rules.example` → Firestore → Rules → Publish
- **Storage:** `storage.rules.example` → Storage → Rules → Publish

---

## How Authentication Works

### Email Magic Link

1. User enters email on `/login`
2. App calls `sendSignInLinkToEmail()` with `handleCodeInApp: true`
3. Email is saved in `localStorage` for completion
4. User clicks link in Gmail → returns to `/login`
5. App detects link via `isSignInWithEmailLink()`
6. App completes sign-in with `signInWithEmailLink()`
7. User is redirected to `/dashboard`

### Google Login

1. User clicks **Continue with Google**
2. `signInWithPopup()` opens Google account selector
3. On success, user is logged in instantly

### Persistence

`browserLocalPersistence` keeps users logged in after closing the browser.

`onAuthStateChanged` listens for auth state and updates the app automatically.

---

## How Firestore Works

### Collection: `students`

Each registered student document stores:

| Field | Type | Description |
|-------|------|-------------|
| fullName | string | Student name |
| course | string | Selected course |
| semester | string | Current semester |
| collegeName | string | College name |
| skills | array | Selected skills |
| bio | string | Short bio |
| profileImage | string | Storage URL |
| email | string | User email |
| uid | string | Firebase UID (owner) |
| loginProvider | string | Google / Email Link |
| createdAt | timestamp | Creation time |
| updatedAt | timestamp | Last update |

### Collection: `profiles`

Stores extended user profile data (display name, bio, photo).

### Real-time Listener

`onSnapshot()` in `studentService.js` listens to the `students` collection. When any document changes, the UI updates instantly without refresh.

---

## How Storage Works

1. User selects a profile image in the registration form
2. File uploads to `students/{uid}/{timestamp}.jpg`
3. `getDownloadURL()` returns the public URL
4. URL is saved in Firestore `profileImage` field
5. Dashboard displays the image from that URL

---

## Project Structure

```
src/
├── firebase.js          # Firebase config (do not change)
├── main.jsx             # App entry point
├── App.jsx              # Routes & providers
├── index.css            # Global styles + Tailwind
├── components/
│   ├── auth/            # Google button
│   ├── dashboard/       # Stats, profile card
│   ├── layout/          # Navbar, Sidebar, Layout
│   ├── students/        # Cards, forms, filters
│   └── ui/              # Button, Modal, Toast, etc.
├── context/
│   ├── AuthContext.jsx  # Auth state provider
│   ├── ThemeContext.jsx # Dark/light mode
│   └── ToastContext.jsx # Notifications
├── hooks/
│   ├── useStudents.js   # Real-time students hook
│   └── useOnlineStatus.js
├── pages/
│   ├── AuthPage.jsx     # Login page
│   ├── DashboardPage.jsx
│   └── ProfilePage.jsx
├── services/
│   ├── authService.js
│   ├── studentService.js
│   └── storageService.js
└── utils/
    ├── constants.js
    └── formatDate.js
```

---

## Deployment

### Firebase Hosting (recommended)

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# Select existing project: genzinstitute-d3f05
# Public directory: dist
# Single-page app: Yes

npm run build
firebase deploy
```

### Vercel / Netlify

1. Connect your Git repository
2. Build command: `npm run build`
3. Output directory: `dist`
4. Add your production URL to Firebase **Authorized domains**

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Magic link not working | Enable Email link in Firebase Auth; add `localhost` to authorized domains |
| Google login fails | Enable Google provider; check popup blockers |
| Firestore permission denied | Apply rules from `firestore.rules.example` |
| Image upload fails | Enable Storage; apply `storage.rules.example` |
| Empty student list | Register a student; check browser console for errors |

---

## Learning Goals Checklist

- [x] Firebase Authentication (Email Link + Google)
- [x] Firestore CRUD operations
- [x] Firebase Storage file uploads
- [x] Real-time listeners with `onSnapshot`
- [x] Protected routes
- [x] React Context API
- [x] Modular project architecture

---

## License

MIT — free for learning and practice.

**Happy coding! 🚀**
