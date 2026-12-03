
const properties = [
    {
        name: "The Grand Villa",
        location: "Beverly Hills, California",
        price: "$4,850,000",
        image: "images/villa.jpg",
        beds: 5,
        baths: 4,
        area: "420 m²"
    },
    {
        name: "Skyline Penthouse",
        location: "Manhattan, New York",
        price: "$3,200,000",
        image: "images/penthouse.jpg",
        beds: 3,
        baths: 3,
        area: "280 m²"
    },
    {
        name: "Modern Estate",
        location: "Miami, Florida",
        price: "$5,600,000",
        image: "images/mansion.jpg",
        beds: 6,
        baths: 5,
        area: "510 m²"
    }
];

const propertyGrid = document.getElementById("property-grid");

properties.forEach(property => {
    const card = document.createElement("div");

    card.className = "property-card";

    card.innerHTML = `
        <div class="property-image">
            <img src="${property.image}" alt="${property.name}">
        </div>

        <div class="property-info">
            <p class="property-location">${property.location}</p>
            <h3>${property.name}</h3>
            <p class="property-price">${property.price}</p>

            <div class="property-details">
                <span>${property.beds} Beds</span>
                <span>${property.baths} Baths</span>
                <span>${property.area}</span>
            </div>

            <a href="#contact" class="property-link">
                View Property →
            </a>
        </div>
    `;

    propertyGrid.appendChild(card);
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

const revealElements = document.querySelectorAll(
    ".properties, .property-card, .about, .contact"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (contactForm.checkValidity()) {
        alert("Thank you! Your consultation request has been received.");
        contactForm.reset();
    }
});
