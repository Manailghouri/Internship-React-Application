# 🎬 MovieFinder

# 🎬 MovieFinder

<p align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Firestore](https://img.shields.io/badge/Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![OMDb API](https://img.shields.io/badge/OMDb_API-0066CC?style=for-the-badge)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

</p>

This project was developed as part of the **FlyRank Frontend AI Engineering Internship – Week 3 Assignment**, using AI as a development assistant while manually reviewing, refining, and improving the generated code.

---

## 🚀 Live Demo

🔗 **Live Application:** *(Add your Vercel/Netlify link here after deployment)*

---

## 📂 GitHub Repository

🔗 **Repository:** https://github.com/Manailghouri/internship-react-application

---

# ✨ Features

- 🔍 Search movies using the OMDb API
- 🎥 Display movie posters, titles, release years, and types
- ❤️ Add or remove favourite movies
- 👤 User Registration with Firebase Authentication
- 🔑 User Login & Logout
- ☁️ Store favourites using Firebase Firestore
- 📱 Fully responsive design
- 🎨 Modern dark-themed UI
- ⚡ Fast loading using Vite
- 🛡️ Form validation and error handling
- 🔄 Loading and empty states
- 📂 Clean MVVM-inspired folder structure

---

# 🛠️ Technologies Used

- React
- TypeScript
- Vite
- Firebase Authentication
- Firebase Cloud Firestore
- OMDb API
- CSS3
- React Router DOM

---

# 📸 Screenshots

## 🏠 Home Page

<img src="./public/screenshots/home.png" width="900"/>

---

## 🔍 Search Movies

<img src="./public/screenshots/search.png" width="900"/>

---

## ❤️ Favourite Movies

<img src="./public/screenshots/favourites.png" width="900"/>

---

## 🔐 Login

<img src="./public/screenshots/login.png" width="900"/>

---

## 📝 Register

<img src="./public/screenshots/register.png" width="900"/>


-----



# 📁 Project Structure

```
src/
│
├── assets/
│
├── components/
│   ├── Header/
│   ├── MovieCard/
│   └── UI/
│
├── pages/
│   ├── Home/
│   ├── Favourites/
│   ├── Login/
│   └── Register/
│
├── services/
│   ├── omdbMovieService.ts
│   ├── firebaseService.ts
│   └── authService.ts
│
├── types/
│
├── App.tsx
└── main.tsx
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/Manailghouri/internship-react-application.git
```

Go into the project

```bash
cd internship-react-application
```

Install dependencies

```bash
npm install
```

Create a `.env` file in the project root.

Example:

```env
VITE_OMDB_API_KEY=YOUR_OMDB_API_KEY

VITE_FIREBASE_API_KEY=YOUR_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=XXXXXXXXXX
VITE_FIREBASE_APP_ID=XXXXXXXXXX
```

Run the development server

```bash
npm run dev
```

Build the project

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

---

# 🔥 Firebase Setup

This project uses Firebase for:

- Authentication
- Cloud Firestore Database

Before running the project:

1. Create a Firebase project.
2. Enable **Email/Password Authentication**.
3. Create a **Cloud Firestore Database**.
4. Copy the Firebase configuration into the `.env` file.
5. Restart the development server.

---

# 🎬 OMDb API Setup

1. Create a free OMDb account.

https://www.omdbapi.com/apikey.aspx

2. Generate your API key.

3. Add it to the `.env` file.

```env
VITE_OMDB_API_KEY=YOUR_KEY
```

---

# 🤖 AI-Assisted Development

AI was used throughout the project as a development assistant.

It helped with:

- React component generation
- TypeScript interfaces
- Firebase integration
- Firestore implementation
- Authentication flow
- Routing
- UI improvements
- Form validation
- Code organisation
- Error handling

All AI-generated code was manually reviewed, tested, and refined before being included in the final application.

---

# 🛠 Manual Improvements

After reviewing the AI-generated code, several manual improvements were made:

- Refactored components for better readability.
- Improved folder organisation.
- Redesigned the navigation bar.
- Enhanced responsiveness.
- Improved loading and error states.
- Added authentication pages.
- Improved favourite movie management.
- Fixed Firebase configuration issues.
- Improved accessibility and form validation.

---

# 📸 Screenshots

## Home Page

*(Add screenshot)*

---

## Search Results

*(Add screenshot)*

---

## Favourites

*(Add screenshot)*

---

## Login

*(Add screenshot)*

---

## Register

*(Add screenshot)*

---

# 📌 Future Improvements

- Google Authentication
- Movie Details Page
- Watchlist feature
- Movie trailers
- Pagination
- User profile page
- Theme switcher
- Advanced filtering
- Search history

---

# 👨‍💻 Author

**Manail Ghouri**

Frontend AI Engineering Intern

GitHub:
https://github.com/Manailghouri

LinkedIn:
https://www.linkedin.com/in/manailghouri/

---

# 📄 License

This project is licensed under the MIT License.