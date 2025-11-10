# React Profile Manager (LocalStorage Auth System)

This is a simple React project where users can create an account, login, and manage their profile.  
All user data is stored inside **localStorage** (mock database).

---

## Features

✅ User Registration  
✅ User Login  
✅ Protected Routes (redirect to login if not logged in)  
✅ Profile Page  
✅ Edit Profile (name, dob, bio, position)  
✅ Update profile picture + cover photo (stored as Base64)  
✅ Toast notifications  
✅ Tailwind UI Design  
✅ Logout

---

## Tech Stack

| Technology                  | Purpose                 |
| --------------------------- | ----------------------- |
| React (useState, useEffect) | Frontend UI             |
| React Router DOM            | Page routing            |
| LocalStorage                | Mock backend            |
| Tailwind CSS                | Styling                 |
| Lucide Icons                | Icons in inputs/buttons |

---

## Pages in the app

| Page        | Description                                   |
| ----------- | --------------------------------------------- |
| `/login`    | User signs in                                 |
| `/register` | Create new user account                       |
| `/account`  | Protected page, only visible if authenticated |

---

## LocalStorage usage

| Key               | Data                     |
| ----------------- | ------------------------ |
| `users`           | Array of all users       |
| `currentUser`     | Currently logged-in user |
| `isAuthenticated` | Boolean login status     |

---

## How to run locally

```bash
npm install
npm run dev
```
