// Simple Navigation Logic
function navigate(screenId) {
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });

    // Show target screen
    const target = document.getElementById(screenId);
    if (target) {
        target.classList.add('active');
    }
}

// Bottom Tab Navigation Logic
function navTab(element, screenId) {
    // Update active state of nav items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });
    element.classList.add('active');

    // Navigate to screen
    navigate(screenId);
}

// Goal Selection Logic
function selectGoal(element) {
    // Deselect all
    const cards = document.querySelectorAll('.selectable');
    cards.forEach(card => {
        card.classList.remove('selected');
    });
    // Select clicked
    element.classList.add('selected');
}

// Simple State Management for Water Tracker
let waterCount = 3;
const maxWater = 8;

function updateWaterUI() {
    // Update text elements
    const homeText = document.getElementById('water-text');
    const detailText = document.getElementById('water-detail-text');
    if (homeText) homeText.innerText = waterCount;
    if (detailText) detailText.innerText = waterCount;

    // Update fill level graphic
    const fill = document.getElementById('water-fill-level');
    if (fill) {
        const percentage = (waterCount / maxWater) * 100;
        fill.style.height = `${percentage}%`;
    }
}

function addWater(event) {
    if (event) event.stopPropagation(); // Prevent card click if clicking button
    if (waterCount < maxWater) {
        waterCount++;
        updateWaterUI();
    }
}

function addWaterDetail() {
    if (waterCount < maxWater) {
        waterCount++;
        updateWaterUI();
    }
}

function subWaterDetail() {
    if (waterCount > 0) {
        waterCount--;
        updateWaterUI();
    }
}

// Initialize UI
updateWaterUI();
