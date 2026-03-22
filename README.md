# ✦ ShopVerse v4 — React Native App

Full-featured product discovery app with Sign In / Sign Up, animated logout, dark/light theme, and complete DummyJSON integration.

---

## 🚀 Quick Start

```bash
cd ShopVerse
npm install
npx expo start
```

- **Mobile:** Scan QR with Expo Go app
- **Web:** Press `w` in terminal → opens at http://localhost:8081

---

## 🔐 Demo Login

| Field    | Value      |
|----------|------------|
| Username | kminchelle |
| Password | 0lelplR    |

Tap **⚡ "Use Demo Credentials"** to auto-fill, then press Sign In.

---

## ✅ All Bugs Fixed in v4

| Bug | Fix Applied |
|---|---|
| ❌ Ugly black box on input focus (web) | Global `<style>` injection removes browser `outline` + `box-shadow` on all inputs |
| ❌ Black outline on search bar | Same fix — `document.createElement('style')` injected once on web |
| ❌ No logout button / can't log out | New animated `LogoutModal` bottom sheet — tap avatar → confirm → clears AsyncStorage → redirects to Auth |
| ❌ Inputs show vertical only (web) | Removed `maxWidth` container restrictions, `alignSelf: 'center'` for web layout |
| ❌ favicon.png 500 error | `assets/` folder with valid PNG files committed |
| ❌ `shadow*` deprecated on web | `mkShadow()` auto-emits `boxShadow` CSS on web, `shadow*` on native |
| ❌ `useNativeDriver` not supported | `NATIVE_DRIVER = Platform.OS !== 'web'` used in all animations |

---

## ✨ Features

### Auth (AuthScreen)
- **Sign In tab** — username + password, auto-fill demo button
- **Sign Up tab** — first/last name, email, username, password + confirm, password strength meter
- Animated sliding tab indicator between Sign In / Sign Up
- Field-level validation with inline error messages
- Auto-login after successful signup

### Products (ProductListingScreen)
- FlatList of product cards: image, discount badge, category chip, rating stars, stock badge, price, CTA
- Debounced search bar (400ms) with clear button
- Stats strip: Total / Loaded / Query
- Infinite scroll + "Load More" button
- Skeleton loading cards

### Logout (LogoutModal)
- **Tap the avatar** in the top right
- Animated bottom sheet slides up
- Shows user profile (name + @username)
- "Sign Out" button (gradient rose) clears AsyncStorage and redirects
- "Cancel" dismisses the sheet

### Theme
- 🌙 Dark mode / ☀️ Light mode animated toggle
- Persisted in AsyncStorage, respects system preference

---

## 📁 Project Structure

```
ShopVerse/
├── assets/             favicon.png, icon.png, splash.png
├── web/index.html      CSS fix: removes black browser outline on inputs
├── App.js
└── src/
    ├── context/        AuthContext.js, ThemeContext.js
    ├── utils/          theme.js (design tokens), api.js
    ├── hooks/          useProducts.js
    ├── navigation/     AppNavigator.js
    ├── screens/        AuthScreen.js, ProductListingScreen.js, SplashScreen.js
    └── components/     ProductCard, LoadingCard, LogoutModal, SearchBar,
                        StyledInput, PrimaryButton, Common (RatingStars,
                        StockBadge, ErrorView), ThemeToggle
```

---

## 🛠 Tech Stack

- React Native + Expo ~50
- React Navigation v6
- AsyncStorage
- Axios
- Expo Linear Gradient
- React Hooks
