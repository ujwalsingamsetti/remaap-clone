// src/app.js
// Entry point for the frontend clone, now loads NavBar component


document.addEventListener('DOMContentLoaded', () => {
    // Render NavBar into placeholder
    renderNavBar('navbar');

    const appDiv = document.getElementById('app');
    if (appDiv) {
        const message = document.createElement('p');
        message.textContent = 'Frontend clone is up and running!';
        appDiv.appendChild(message);
    }
});
