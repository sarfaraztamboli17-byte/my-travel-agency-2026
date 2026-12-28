alert("Welcome to TravelWorld!");

// ===================================
// TRAVELWORLD - JAVASCRIPT
// ===================================

// 1. Welcome message in browser console
console.log("Welcome to TravelWorld!");


// 2. Set minimum travel date to today
const travelDate = document.querySelector(
    '.booking-form input[type="date"]'
);

if (travelDate) {
    const today = new Date().toISOString().split("T")[0];
    travelDate.min = today;
}


// 3. Booking Form Validation
const bookingForm = document.querySelector(
    '.booking-form form'
);

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = bookingForm.querySelector(
            'input[type="text"]'
        ).value.trim();

        const email = bookingForm.querySelector(
            'input[type="email"]'
        ).value.trim();

        const phone = bookingForm.querySelector(
            'input[type="tel"]'
        ).value.trim();

        if (!name || !email || !phone) {
            alert("Please fill all required details!");
            return;
        }

        alert(
            "Thank you " + name +
            "! Your booking request has been received."
        );

        bookingForm.reset();
    });
}


// 4. Contact Form
const contactForm = document.querySelector(
    '.contact-form form'
);

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = contactForm.querySelector(
            'input[type="text"]'
        ).value.trim();

        if (!name) {
            alert("Please enter your name!");
            return;
        }

        alert(
            "Thank you " + name +
            "! Your message has been received."
        );

        contactForm.reset();
    });
}


// 5. Destination Explore Buttons
const exploreButtons = document.querySelectorAll(
    '.destination-card button'
);

exploreButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const card = button.closest(".destination-card");

        const destinationName = card.querySelector("h2");

        if (destinationName) {
            const destination = encodeURIComponent(
                destinationName.textContent.trim()
            );

            window.location.href =
                "booking.html?destination=" + destination;
        }
    });
});


// 6. Show selected destination on Booking Page
const params = new URLSearchParams(window.location.search);
const selectedDestination = params.get("destination");

if (selectedDestination) {
    const destinationSelect = document.querySelector(
        '.booking-form select'
    );

    if (destinationSelect) {
        const options = Array.from(destinationSelect.options);

        const matchingOption = options.find(function(option) {
            return option.text.trim().toLowerCase() ===
                selectedDestination.trim().toLowerCase();
        });

        if (matchingOption) {
            destinationSelect.value = matchingOption.value;
        }
    }
}
