# FitHub – Mobile App Wireframing

## Project Overview
FitHub is a simple fitness and healthy-lifestyle mobile application concept designed specifically for college students and young adults. This project contains low-fidelity wireframes, an interactive HTML prototype, and complete UX documentation detailing the early-stage design planning and user-flow creation process.

## Assignment Objective
- Conduct basic user research to define user needs.
- Create user personas and user flows.
- Design low-fidelity wireframes for a mobile application using Figma or Adobe XD (provided here as importable SVGs).
- Document the design-thinking process.
- **Expected Learning Outcome:** Understand early-stage design planning and user-flow creation.

## Problem Statement
"College students need a simple, fast, and visually clean way to track their daily fitness habits (steps, water, and short workouts) because existing fitness applications feel overwhelming, time-consuming, and difficult to maintain consistently alongside a busy academic schedule."

## Target Users
- College students (Age ~18–25)
- Beginners / intermediate fitness users
- Individuals with busy academic schedules

## Features
- Passive daily step tracking.
- One-tap daily water intake logging.
- Categorized quick workouts for busy schedules.
- Simplified weekly progress tracking.
- Easily adjustable daily goals.

## Documentation Links
- [User Research](user-research.md)
- [User Personas](personas.md)
- [User Flows](user-flow.md)
- [Information Architecture](information-architecture.md)
- [Design Thinking Process](design-thinking.md)
- [Usability Testing Plan](usability-testing.md)
- [Wireframe Explanations](wireframes.md)

## Low-Fidelity Wireframes
The project includes 10 core screens designed as 390x844px low-fidelity wireframes. They use grayscale styling and simple placeholder shapes to focus on structure and flow rather than visual design.

1. Welcome Screen
2. Login / Sign Up
3. Profile Setup
4. Goal Selection
5. Home Dashboard
6. Workout Selection
7. Workout Details
8. Water Tracker
9. Progress Dashboard
10. Profile Settings

## Prototype
An interactive, browser-based prototype is included to demonstrate the user flow and simulate a mobile phone interface.

### Technologies Used
- HTML5
- Vanilla CSS
- Vanilla JavaScript
- SVG (for wireframe exports)

## Project Structure
```
/fithub-wireframe
│
├── index.html                  # Interactive prototype entry point
├── styles.css                  # Prototype styling (mobile simulation, grayscale)
├── script.js                   # Prototype navigation logic
│
├── README.md                   # This file
├── user-research.md            # Simulated user research and findings
├── personas.md                 # 3 Target user personas
├── user-flow.md                # Primary and secondary user journeys
├── information-architecture.md # App structural hierarchy
├── design-thinking.md          # 5-stage design process documentation
├── usability-testing.md        # Simulated testing plan and scenarios
├── wireframes.md               # Detailed screen-by-screen UX reasoning
│
├── /wireframes                 # Importable SVG wireframe files
│   ├── welcome.svg
│   ├── login.svg
│   ├── profile-setup.svg
│   ├── goal-selection.svg
│   ├── home.svg
│   ├── workout.svg
│   ├── workout-details.svg
│   ├── water-tracker.svg
│   ├── progress.svg
│   └── profile.svg
```

## How to Run the Prototype
No build tools or servers are strictly required.
1. Simply double-click `index.html` to open it in any modern web browser.
2. For the best experience, open the browser's Developer Tools (F12) and toggle "Device Toolbar" (Ctrl+Shift+M) to simulate a mobile viewport, though the CSS also contains a hardcoded mobile container.
3. *Optional*: If you prefer using a local server, you can run `npx serve` or use the VS Code "Live Server" extension in this directory.

## Figma Import
The wireframes were generated as raw SVG files for maximum compatibility.
1. Open Figma or Adobe XD.
2. Locate the `/wireframes` folder in this project.
3. Drag and drop the `.svg` files directly onto your Figma canvas. They will import as editable vector shapes and text.

## Author
**Student Name:** [YOUR NAME]  
**College:** [YOUR COLLEGE]  
**Department:** [YOUR DEPARTMENT]  
**Course/Subject:** [YOUR SUBJECT]
