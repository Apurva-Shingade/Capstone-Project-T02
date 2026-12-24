# ANNEXURE – WEEKLY CAPSTONE PROJECT PROGRESS REPORT

WEEK1:

| Field | Details |
| :--- | :--- |
| **Project Title** | Smart Irrigation |
| **Team ID** | T02 |
| **Project Guide** | PROF. S. V. PARANJAPE |
| **Academic Year** | 2026–27 |
| **Week Number** | Week 01 |
| **Reporting Period** | From: 15-12-2026 To:23-12-2026
| **GitHub Repository URL** | https://github.com/Apurva-Shingade/Capstone-Project-T02 |

---

## 1. Objectives Planned for This Week

- Initialize the team GitHub repository (`Capstone-Project-T02`) with the prescribed capstone directory structure (`Documentation/`, `Source-Code/`, `Design/`, `Testing/`, `Screenshots/`, `Weekly-Progress-Report/`).
- Set up the cross-platform mobile application workspace using Expo, React Native, TypeScript, and Expo Router.
- Design and develop the frontend screens for User Authentication (Login & Sign-Up), Home Dashboard, Farm Workspace & Irrigation Controls, Farm Activity & Sensor Telemetry, Profile & Settings, and AI Crop Disease Detector.
- Establish a unified Day/Night theme system, reusable UI components, and client-side state contexts ready for future backend and hardware integration.

---

## 2. Work Completed During This Week

- Created the `Capstone-Project-T02` repository structure and initialized the Expo SDK 58 mobile application inside `Source-Code/mobile-app`.
- Built the authentication frontend (`login.tsx`, `signup.tsx`, `AuthContext.tsx`) with phone/email and password validation, Forgot Password dialog, OTP verification dialog, Google sign-in UI option, farmer registration form, and protected route guards (`Stack.Protected`).
- Implemented the Home Dashboard (`index.tsx`) featuring farm overview KPI cards (total area, active crops, sections, active irrigation zones), main pumpset status card, crop section cards, alerts modal, and an "Add Farm Section" modal powered by `FarmContext.tsx`.
- Developed the Farm Workspace & Irrigation Control screen (`farm-workspace.tsx`) with soil/crop metadata chips, moisture percentage status, motor pump confirmation modal, watering method selection (Drip Irrigation, Sprinkler, Direct Pipe, Manual), and irrigation schedule presets.
- Built the AI Crop Disease Detector screen (`disease-detector.tsx`) supporting gallery image upload and camera capture (`expo-image-picker`), image preview/replace/remove actions, API integration scaffold (`DISEASE_DETECTION_API_URL`), and structured diagnosis result cards (crop name, prediction, confidence, symptoms, causes, treatment, and prevention).
- Created the Farm Activity & Zones screen (`activity.tsx`) with mock ESP32 + Firebase RTDB sync banner, DHT11 climate and FC-37 rain sensor cards, per-zone irrigation relay switches, and recent activity logs, along with the Profile & Settings screen (`settings.tsx`) with a Day/Night theme switcher.

---

## 3. Individual Contribution of Team Members

| Sr. No. | Student Name | Work Completed / Contribution |
| :---: | :--- | :--- |
| 1 | APURVA DINESH SHINGADE | Repository setup (`Capstone-Project-T02`), Expo mobile app initialization, Home Dashboard (`index.tsx`), Farm Workspace & Irrigation Controls (`farm-workspace.tsx`), and `FarmContext.tsx` state management. |

| 2 | BHAKTI BHAGWAN PATIL | Frontend creation for Login page (`login.tsx`), Sign-Up page (`signup.tsx`), form validation, Forgot Password & OTP modals, Google sign-in UI, and mock `AuthContext.tsx` with protected route guards. |

| 3 | GAURAV GAJANAN GAWANDE | Frontend creation for AI Crop Disease Detector (`disease-detector.tsx`), gallery/camera image upload via `expo-image-picker`, image preview controls, API integration scaffold, and diagnosis result UI. |

| 4 | SACHIN ARJUN JADHAV | Frontend creation for Farm Activity & Zones telemetry screen (`activity.tsx` with DHT11, FC-37, and zone relay controls) and Profile & Settings screen (`settings.tsx`). |

| 5 | RUSHIKESH RAHUL KOTHALKAR | Light/Dark theme system (`theme.ts`, `ThemeContext.tsx`), custom bottom tab bar navigation (`(tabs)/_layout.tsx`), and reusable UI/SVG components (`BrandMark.tsx`, `FormInput.tsx`, `PrimaryButton.tsx`, `ThemedDialogModal.tsx`, `ThemeToggleButton.tsx`, `FarmHeroIllustration.tsx`, `FarmWorkspaceIcons.tsx`, `WaterPumpIllustration.tsx`). |

---

## 4. Technologies / Tools Used

- **Mobile Framework & Routing:** React Native (`0.88.2`), Expo (`~58.1.4`), Expo Router (`~58.1.1`)
- **Language & Core:** TypeScript (`~6.0.3`), React (`19.3.0`)
- **UI & Device Libraries:** `lucide-react-native`, `@expo/vector-icons`, `expo-image`, `expo-image-picker`, `react-native-svg`, `react-native-reanimated`, `react-native-safe-area-context`
- **Planned Hardware & Backend Integration (UI/Mock Ready):** ESP32, DHT11 & FC-37 Sensors, Firebase Authentication & Realtime Database, AI Crop Disease Detection REST API
- **Version Control & Code Quality:** Git, GitHub, ESLint (`eslint-config-expo`)

---

## 5. Challenges Faced

- Backend AI model API (`DISEASE_DETECTION_API_URL`), Firebase Auth/RTDB, and live ESP32 sensor hardware are not yet connected, making end-to-end live data testing unavailable during Week 01.
- Ensuring smooth cross-platform behavior across Android, iOS, and Web (such as handling Web camera fallback in `disease-detector.tsx` and replacing native-only alerts with custom cross-platform modals).
- Maintaining visual consistency across independently developed modules (`disease-detector.tsx` currently uses static light colors instead of `ThemeContext`).

---

## 6. Solutions Implemented

- Implemented clean React Context abstractions (`AuthContext.tsx`, `FarmContext.tsx`, `ThemeContext.tsx`) with realistic mock states and explicit `TODO` integration hooks so all frontend user flows can be tested and reviewed immediately.
- Added `Platform.OS === 'web'` fallback handling in `disease-detector.tsx` for image selection and built `ThemedDialogModal.tsx` for consistent cross-platform dialogs.
- Structured navigation using Expo Router `Stack.Protected` guards and a custom `FarmTabBar` that links sub-routes (`farm-workspace.tsx`) cleanly from the Home Dashboard.

---

## 7. Evidence of Work

*Mention screenshots, diagrams, source-code links or other evidence uploaded to the repository.*

- **Evidence / Screenshot 1:** ______________________________________________________
- **Evidence / Screenshot 2:** ______________________________________________________
- **Source Code Paths (Week 01 Frontend):**
  - `Source-Code/mobile-app/src/app/(auth)/login.tsx` & `signup.tsx`
  - `Source-Code/mobile-app/src/app/(tabs)/index.tsx` & `farm-workspace.tsx`
  - `Source-Code/mobile-app/src/app/(tabs)/disease-detector.tsx`
  - `Source-Code/mobile-app/src/app/(tabs)/activity.tsx` & `settings.tsx`
  - `Source-Code/mobile-app/src/context/` (`AuthContext.tsx`, `FarmContext.tsx`, `ThemeContext.tsx`) & `Source-Code/mobile-app/src/components/`
- **GitHub Commit / Pull Request Link(s):**
  - [`df7c7a2` – Folder structure created](https://github.com/Apurva-Shingade/Capstone-Project-T02/commit/df7c7a2ce4b9e8ec2207fbf0c56de64c6f3c473c)
  - [`67152e5` – Initial commit](https://github.com/Apurva-Shingade/Capstone-Project-T02/commit/67152e5cf1eec5078d8331a174a8f5f4992feb92)
  - [`74a126c` – added disease-detector page](https://github.com/Apurva-Shingade/Capstone-Project-T02/commit/74a126ca8f7febce4c1c69c67f8b67ce9054d55c)
  - [`4fcdb2e` – Frontend before confirmation](https://github.com/Apurva-Shingade/Capstone-Project-T02/commit/4fcdb2ed76f72d66ca838606719a5150676bb295)

---

## 8. Plan for Next Week

- Confirm project title, frontend UI design, and weekly report details with Project Guide (`PROF. S. V. PARANJAPE`).
- Capture application screenshots and upload them to `Screenshots/` (and update Evidence links above), along with completing the root `README.md` and `Design/` documentation.
- Unify `disease-detector.tsx` with `ThemeContext` so Night Mode is supported across every tab.
- Begin integrating Firebase Authentication, Firebase Realtime Database, ESP32 sensor/relay communication, and the AI Crop Disease Detection API.

---

## 9. Overall Project Status

- [ ] Not Started
- [x] In Progress
- [ ] Completed

---

## 10. Project Guide Remarks

__________________________________________________________________________________

__________________________________________________________________________________

**Project Guide Name:** PROF. S. V. PARANJAPE 
; **Review Date:** __23-12-2026________________

________________________________________________

