# Information Architecture

The Information Architecture (IA) outlines the structural hierarchy of the FitHub application, showing how screens and features are organized.

```text
FitHub
│
├── Onboarding
│   ├── Welcome / Splash Screen
│   ├── Login / Sign Up
│   ├── Basic Profile Setup (Height, Weight, Age)
│   └── Initial Goal Selection
│
├── Home (Dashboard)
│   ├── Daily Steps Summary
│   ├── Quick Water Logger
│   ├── Next Recommended Workout
│   └── Today's Goal Progress
│
├── Workouts
│   ├── Workout Categories (Cardio, Strength, Stretch)
│   ├── Workout Details (Time, Intensity, Exercises)
│   ├── Active Workout View
│   └── Workout Summary
│
├── Progress
│   ├── Weekly Activity Chart
│   ├── Historical Step Data
│   └── Goal Consistency Streak
│
├── Goals
│   ├── Current Targets (Steps, Water, Workouts)
│   └── Edit Goals Screen
│
└── Profile
    ├── Personal Information Display
    ├── Edit Profile
    └── App Settings (Notifications, Theme)
```

## Reasoning for this Structure

1. **Flat Navigation**: The app relies heavily on a persistent bottom navigation bar (Home, Workouts, Progress, Goals, Profile). This ensures that no core feature is ever more than one tap away.
2. **Dashboard-Centric**: The Home screen acts as an aggregator. Since our user research identified "Time Scarcity" and "Desire for Simplicity" as key factors, the Home screen surfaces the most frequently used actions (checking steps, adding water) immediately.
3. **Progress Isolation**: While daily progress is on the Home screen, long-term trends are separated into a "Progress" tab. This prevents the Home screen from becoming cluttered with historical charts, reducing cognitive load for the user just trying to log a glass of water.
4. **Distinct Goal Management**: By separating "Goals" from "Profile", we acknowledge that editing goals is a frequent action for college students whose schedules change weekly, whereas editing personal data (like height/age) is rare.
