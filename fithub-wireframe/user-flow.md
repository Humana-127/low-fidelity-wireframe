# User Flows

## Primary User Flow (Onboarding & Daily Use)

The core journey of a new user opening the app, setting it up, and performing daily tracking.

```mermaid
graph TD
    A[Open App] --> B[Welcome / Splash Screen]
    B --> C[Sign Up / Login]
    C --> D[Basic Profile Setup]
    D --> E[Set Fitness Goal]
    E --> F[Home Dashboard]
    F --> G{User Action}
    
    G -->|View| H[Check Daily Steps & Water]
    G -->|Track| I[Log Activity / Add Water]
    G -->|Review| J[View Weekly Progress]
    G -->|Update| K[Edit Goals]
```

---

## Secondary Flows

### Water Tracking Flow
How a user logs their hydration.

```mermaid
graph LR
    A[Home Dashboard] --> B[Tap Water Tracker Card]
    B --> C[Water Detail Screen]
    C --> D[Tap 'Add Glass' Button]
    D --> E[Progress Bar Updates]
    E --> F[Return to Home]
```

### Workout Flow
How a user finds and completes a workout.

```mermaid
graph TD
    A[Home Dashboard] --> B[Tap Workouts]
    B --> C[Select Workout Category]
    C --> D[View Workout Details]
    D --> E[Tap 'Start Workout']
    E --> F[Workout Active Screen]
    F --> G[Tap 'Complete Workout']
    G --> H[Workout Summary / Stats]
    H --> I[Return to Home]
```

### Goal Flow
How a user updates their targets.

```mermaid
graph LR
    A[Home Dashboard] --> B[Tap Goals Tab]
    B --> C[View Current Goals]
    C --> D[Tap 'Edit Goal']
    D --> E[Adjust Step/Water/Workout Target]
    E --> F[Save Goal]
    F --> G[Return to Goal Progress]
```

### Profile Flow
How a user manages their personal information.

```mermaid
graph LR
    A[Home Dashboard] --> B[Tap Profile Tab]
    B --> C[View Profile Details]
    C --> D[Tap 'Edit Profile']
    D --> E[Update Weight / Height / Settings]
    E --> F[Save Changes]
```
