# Wireframe Documentation

This document explains the purpose, components, and UX reasoning behind each of the 10 low-fidelity wireframe screens designed for FitHub.

## Design Conventions
- **Viewport**: 390 × 844 px (Standard iPhone layout).
- **Aesthetics**: Grayscale only. No high-fidelity colors, typography, or branding.
- **Placeholders**: Rectangles with an "X" represent images; standard box icons represent UI elements.
- **Navigation**: Persistent bottom tab bar across main screens.

---

### 1. Welcome / Splash Screen (`welcome.svg`)
- **Purpose**: First screen the user sees upon opening the app.
- **Main Components**: App Logo placeholder, App Name (FitHub), "Get Started" button, "Log In" link.
- **User Actions**: Initiate signup or login.
- **UX Reasoning**: Kept extremely minimal to reduce cognitive load. Focuses the user entirely on the primary action: getting started.

### 2. Login / Sign Up Screen (`login.svg`)
- **Purpose**: Authenticate the user.
- **Main Components**: Email field, Password field, Login Button, "Sign in with Google/Apple" placeholder buttons.
- **User Actions**: Enter credentials to access the app.
- **UX Reasoning**: Standardized layout that users expect. Social login buttons are included to provide the low-friction onboarding desired by busy students.

### 3. Basic Profile Setup (`profile-setup.svg`)
- **Purpose**: Collect essential data for fitness tracking.
- **Main Components**: Input fields for Age, Height, Weight; "Continue" button.
- **User Actions**: Input basic biometric data.
- **UX Reasoning**: Only asks for the absolute minimum data required to calculate things like step distance or water needs. Avoids overwhelming the user with a 10-page questionnaire.

### 4. Fitness Goal Selection (`goal-selection.svg`)
- **Purpose**: Set the initial baseline for the app's tracking.
- **Main Components**: Large selectable cards for Goal Types (e.g., "Stay Active", "Build Muscle", "Drink More Water"); "Finish Setup" button.
- **User Actions**: Select a primary goal.
- **UX Reasoning**: Uses visual cards rather than dropdown menus because they are easier to tap and feel more engaging during the onboarding phase.

### 5. Home Dashboard (`home.svg`)
- **Purpose**: The central hub providing at-a-glance information.
- **Main Components**: Header with greeting, Steps circular progress bar, Water tracking card with a '+' button, Quick Workout card, Bottom Navigation.
- **User Actions**: View steps, add water, start a recommended workout, navigate to other tabs.
- **UX Reasoning**: Addresses the primary user need for speed. The most common actions (checking steps, adding water) require zero navigation.

### 6. Workout Selection (`workout.svg`)
- **Purpose**: Browse available exercises.
- **Main Components**: Search bar, Category pills (Cardio, Strength, Stretch), List of workout cards (with placeholder image, title, and duration).
- **User Actions**: Filter and select a workout.
- **UX Reasoning**: Categorization helps beginners who don't know what to do. Displaying the duration prominently respects the user's limited time.

### 7. Workout Details (`workout-details.svg`)
- **Purpose**: Review a workout before starting it.
- **Main Components**: Large placeholder hero image, Workout title, Duration/Intensity stats, List of exercises, "Start Workout" button.
- **User Actions**: Review the routine and initiate it.
- **UX Reasoning**: Gives the user a clear expectation of what the workout entails before they commit time and energy to it.

### 8. Water Tracker (`water-tracker.svg`)
- **Purpose**: Detailed view of daily hydration.
- **Main Components**: Large visual representation of a water bottle/glass filling up, Daily goal text, Add/Subtract buttons, History list of today's logs.
- **User Actions**: Increment or decrement logged water.
- **UX Reasoning**: While quick logging exists on the Home screen, this dedicated screen allows users to correct mistakes (subtracting water) or view exactly when they drank throughout the day.

### 9. Progress Dashboard (`progress.svg`)
- **Purpose**: View historical data and consistency.
- **Main Components**: Weekly bar chart placeholder, "Days Active" stat, "Goals Met" stat.
- **User Actions**: Review past performance.
- **UX Reasoning**: Separated from the Home screen so daily use isn't cluttered by historical charts. Focuses on simple consistency metrics rather than complex caloric analysis.

### 10. Profile & Settings (`profile.svg`)
- **Purpose**: Manage account and application settings.
- **Main Components**: User avatar placeholder, Name/Email, List of menu items (Edit Profile, Notifications, Dark Mode, Log Out).
- **User Actions**: Navigate to specific account settings.
- **UX Reasoning**: Uses a standard list layout for familiarity. Settings are grouped logically to help the user find what they need quickly.

---

## How to Import Wireframes into Figma

Because these wireframes were generated as SVG (Scalable Vector Graphics) files, they are universally compatible with modern design tools.

1. Open **Figma** or **Adobe XD**.
2. Create a new design file.
3. Locate the `wireframes/` folder in this project directory on your local machine.
4. Select all the `.svg` files.
5. Drag and drop them directly onto your Figma canvas.
6. The SVG elements (rectangles, text, lines) will be fully editable vector paths within Figma, allowing you to modify the layout, text, or shapes as needed.
