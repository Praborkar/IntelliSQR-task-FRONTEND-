# IntelliSQR Todo Manager – Frontend

A clean and fast React + TypeScript frontend for managing todos with authentication, form validation, and real-time updates.

## 🌍 Live Demo
**Frontend:** https://intellisqr.netlify.app  
**Backend API:** https://intellisqr-task-backend.onrender.com

## 🚀 Tech Stack
- React + TypeScript  
- Vite  
- Zustand (global state)  
- React Query (data fetching)  
- React Hook Form  
- Zod (schema validation)  
- React Router  
- Axios  

## ✨ Features
### Authentication
- Signup  
- Login  
- Logout  
- Session persistence (JWT based)

### Todo Management
- Create todo  
- Update todo  
- Delete todo  
- Mark completed / pending  
- View completed, pending, deleted todos  
- Auto refetch via React Query  

## 📂 Folder Structure
```
src/
  api/
  components/
  hooks/
  pages/
  store/
  schemas/
  App.tsx
  main.tsx
```

## ⚙️ Getting Started
```
git clone <your-frontend-repo>
cd frontend
npm install
npm run dev
```

### Create `.env`
```
VITE_API_URL=https://intellisqr-task-backend.onrender.com/api
```

## 📌 Assumptions
- Users must be authenticated to manage todos.  
- All API calls use JWT stored in local storage.  
- Zod validates form data before submission.  

## 📸 Demo Video
https://drive.google.com/file/d/1iNjJmO8ACJ7nBp-672y2bVnB9ps7gXjX/view?usp=drive_link
