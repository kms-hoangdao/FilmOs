# FilmOS(React Native)

A **mobile app for film photographers** to log film rolls and track shot metadata.

---

## 📸 Overview

FilmOS allows photographers to:

- Track film rolls
- Log shot metadata (aperture, shutter speed, focal length)
- Attach reference images
- Organize film photography workflow

The app is designed with a **local-first architecture**, meaning it works completely offline and can optionally support cloud sync later.

---

## 🚀 Features (MVP)

### 🎞 Roll Management

- Create a film roll
- Track roll progress (e.g., 12 / 36 shots)
- View active and completed rolls

### 📷 Shot Logging

- Add shot metadata
- Aperture
- Shutter speed
- Focal length
- Notes
- Attach reference image

### 🗂 Data Management

- Local SQLite database
- Offline-first workflow
- Export / Import backup (JSON)

---

## 🧱 Architecture

The app follows a **clean architecture with repository pattern** to allow future backend integration.

```
UI (Screens)
   ↓
State Store (Zustand)
   ↓
Repository Layer
   ↓
Local DataSource (SQLite)
   ↓
Remote DataSource (Future backend)
```

### Key Principles

- UI does not depend on database
- Repository abstracts data access
- Ready for cloud sync in the future

---

## 📁 Project Structure

```
src/
 ├── features/
 │    ├── roll/
 │    │     ├── screens/
 │    │     ├── components/
 │    │     ├── roll.repository.ts
 │    │     ├── roll.store.ts
 │    │     └── roll.types.ts
 │
 │    └── shot/
 │
 ├── core/
 │    ├── database/
 │    ├── network/
 │    ├── storage/
 │    └── sync/
 │
 ├── navigation/
 ├── components/
 └── utils/
```

---

## 🗃 Database Schema

### Rolls

| Field           | Type      |
| --------------- | --------- |
| id              | uuid      |
| film_brand      | string    |
| film_model      | string    |
| iso             | number    |
| total_exposures | number    |
| created_at      | timestamp |
| updated_at      | timestamp |

### Shots

| Field         | Type      |
| ------------- | --------- |
| id            | uuid      |
| roll_id       | uuid      |
| shot_number   | number    |
| aperture      | string    |
| shutter_speed | string    |
| focal_length  | number    |
| note          | text      |
| image_uri     | string    |
| created_at    | timestamp |

---

## 🖼 Image Storage

Images are stored locally using:

- `expo-image-picker`
- `expo-file-system`

Structure:

```
app-storage/
   rolls/
      roll-id/
         shot-1.jpg
         shot-2.jpg
```

Only the **image path** is stored in the database.

---

## ⚙️ Tech Stack

- React Native (Expo)
- TypeScript
- SQLite (`expo-sqlite`)
- Zustand (state management)
- React Navigation
- Expo Image Picker
- Expo File System

---

## 🛠 Installation

Clone the repository:

```
git clone https://github.com/your-username/filmer-clone.git
```

Install dependencies:

```
npm install
```

Run the project:

```
npx expo start
```

---

## 📦 Future Improvements

Planned features for later versions:

- Cloud synchronization
- Multi-device support
- User authentication
- Cloud image storage
- Film library database
- Shot analytics

---

## ☁️ Future Backend (Optional not now)

Possible backend options:

- Supabase
- Firebase
- Custom API (NestJS)

Images would be stored using **object storage** such as:

- AWS S3
- Supabase Storage
- Cloudflare R2

---

## 🧪 Testing

Recommended testing tools:

- Jest
- React Native Testing Library

---

## 📱 Release

To build for iOS / Android:

```
npx expo prebuild
npx expo run:ios
```

or use:

```
eas build
```

---

## 🤝 Contributing

Pull requests are welcome.
For major changes, please open an issue first to discuss what you would like to change.

---

## 📄 License

MIT License

---

## 👨‍💻 Author

Created by **Dao Viet Hoang**

Film photography enthusiast & software developer.
