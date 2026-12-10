
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});

// Interactive portfolio demonstration only.
// These events are simulated and do not come from physical sensors.

function simulateEvent(type) {
    const activity = document.getElementById("activityValue");
    const zone = document.getElementById("zoneValue");
    const message = document.getElementById("alertMessage");

    const events = {
        normal: {
            activity: "Normal",
            zone: "Safe",
            message: "Normal activity — no simulated safety event."
        },
        inactivity: {
            activity: "Inactive",
            zone: "Safe",
            message: "Demo alert: prolonged inactivity detected."
        },
        fall: {
            activity: "Fall event",
            zone: "Safe",
            message: "Demo alert: fall event received by the simulator."
        },
        zone: {
            activity: "Movement",
            zone: "Restricted",
            message: "Demo alert: restricted-zone entry detected."
        }
    };

    const selected = events[type];

    if (!selected) return;

    activity.textContent = selected.activity;
    zone.textContent = selected.zone;
    message.textContent = selected.message;
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
        const target = document.querySelector(link.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});
