# Design Thinking Process

This document outlines the five stages of the Design Thinking process applied to the creation of the FitHub wireframes.

## 1. Empathize
In this stage, we focused on understanding the target audience: college students aged 18-25. 

**User Problems Identified:**
- Students have erratic schedules that make long gym sessions difficult.
- Academic stress lowers the motivation to exercise.
- Existing fitness applications are designed for enthusiasts, providing overwhelming amounts of data that intimidate beginners.
- Basic health habits, like drinking water, are often forgotten during long study sessions.

**Research Questions Addressed:**
We explored how students track fitness, what their primary barriers to entry are, and what a minimum viable fitness dashboard should look like for someone prioritizing speed and simplicity over detailed analytics.

## 2. Define
Based on our empathy research, we established a clear problem statement that guided the entire design process:

**Problem Statement:**
*"College students need a simple, fast, and visually clean way to track their daily fitness habits (steps, water, and short workouts) because existing fitness applications feel overwhelming, time-consuming, and difficult to maintain consistently alongside a busy academic schedule."*

## 3. Ideate
To solve the defined problem, we brainstormed potential features and solutions:
1. **One-Tap Water Logger:** A button directly on the home screen to add water without opening new menus.
2. **Passive Step Tracking:** Integration with phone sensors to display steps immediately upon opening the app.
3. **Quick Workout Categories:** 10-15 minute workouts categorized by intent (e.g., "Study Break Stretch", "Quick Core").
4. **Guilt-Free Goal Setting:** Allowing users to easily lower their goals during exam weeks without the app sending negative notifications.
5. **Visual Streak Indicators:** Simple visual cues (like a filled circle) showing if today's goals are met.
6. **Dark Mode / Focus Mode:** A muted color palette that doesn't strain the eyes during late-night study sessions.
7. **No-Jargon Interface:** Using terms like "Walking" instead of "LISS Cardio".
8. **Weekly Summary Card:** A simple bar chart at the end of the week showing consistency.

## 4. Prototype
We selected a low-fidelity wireframing approach to rapidly test the layout and information hierarchy without getting distracted by colors, typography, or branding.

**Why Low Fidelity?**
Low fidelity forces the focus onto the user flow. If a user cannot figure out how to log a workout using gray boxes and simple text, adding color will not fix the underlying UX flaw. We used a standard 390x844px mobile viewport and simple shapes (rectangles for images/buttons, lines for text) to represent the interface.

## 5. Test
While real user testing was simulated for this project, the planned testing methodology involves task-based usability testing. 

**How the Wireframes Could Be Tested:**
- Present the interactive HTML/JS prototype to 5 college students.
- Ask them to perform specific tasks (e.g., "Log a glass of water," "Change your step goal to 10,000").
- Observe where they hesitate or tap incorrectly.

## Key Design Decisions & Reasoning
1. **Bottom Navigation Bar:** Chosen over a hamburger menu because core features (Home, Workouts, Progress) need to be instantly accessible to save the user time.
2. **Water Tracker on Home Screen:** Hydration was identified as a major pain point, so we removed the friction of navigating to a separate screen to log it.
3. **Large, Tap-Friendly Cards:** College students often use their phones on the move (walking to class); large UI elements prevent mis-taps.
4. **Grayscale Styling (for the wireframes):** Deliberately chosen to ensure stakeholders evaluate the structure and flow rather than the aesthetics.
5. **Separation of Goals and Progress:** Progress shows history, Goals dictate the future. Separating them prevents the cognitive overload of looking at past data while trying to set a new target.
