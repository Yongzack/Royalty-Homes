document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            if (navLinks) navLinks.classList.remove('active');
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});

// Add animation when scrolling into view
const sections = document.querySelectorAll('section');

const fadeInOnScroll = (entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            requestAnimationFrame(() => {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            });
        }
    });
};

const observer = new IntersectionObserver(fadeInOnScroll, {
    threshold: 0.1,
    rootMargin: '50px'
});

sections.forEach(section => {
    section.style.opacity = 0;
    section.style.transform = 'translateY(10px)';
    section.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
    observer.observe(section);
});


// Property Details
const propertyDetails = {
    1: {
        title: "4 Bedroom Unit",
        price: "Contact for Price",
        location: "Kapenguria Town, West Pokot",
        size: "Spacious",
        yearBuilt: "2023",
        description: "Spacious family home in a serene compound",
        image: "images/Picture5.jpg",
        amenities: [
            { icon: "fas fa-bed", text: "Master Ensuite" },
            { icon: "fas fa-utensils", text: "Modern Kitchen" },
            { icon: "fas fa-couch", text: "Spacious Living Area" },
            { icon: "fas fa-car", text: "Parking Space" }
        ]
    },
    2: {
        title: "2 Bedroom Unit",
        price: "Contact for Price",
        location: "Kapenguria Town, West Pokot",
        size: "Comfortable",
        yearBuilt: "2023",
        description: "Modern and comfortable living space",
        image: "images/Picture6.jpg",
        amenities: [
            { icon: "fas fa-bath", text: "Ensuite Bathroom" },
            { icon: "fas fa-utensils", text: "Fitted Kitchen" },
            { icon: "fas fa-couch", text: "Cozy Living Room" },
            { icon: "fas fa-car", text: "Parking Space" }
        ]
    },
    3: {
        title: "Servant Quarter",
        price: "Contact for Price",
        location: "Kapenguria Town, West Pokot",
        size: "2 Rooms",
        yearBuilt: "2023",
        description: "Comfortable 2-room servant quarter",
        image: "images/Picture7.jpg",
        amenities: [
            { icon: "fas fa-door-open", text: "2 Rooms" },
            { icon: "fas fa-hands-helping", text: "Shared Facilities" },
            { icon: "fas fa-door-closed", text: "Private Entrance" },
            { icon: "fas fa-home", text: "Basic Amenities" }
        ]
    }
};

function showPropertyDetails(id) {
    const property = propertyDetails[id];
    const modal = document.getElementById('propertyModal');
    modal.querySelector('.modal-title').textContent = property.title;
    modal.querySelector('.detail-description').textContent = property.description;
    
    const amenitiesList = modal.querySelector('.amenities-list');
    amenitiesList.innerHTML = property.amenities
        .map(amenity => `<li><i class="fas fa-check"></i> ${amenity}</li>`)
        .join('');
    
    modal.style.display = 'block';
}
// Update the slideshow functionality
document.addEventListener('DOMContentLoaded', function() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const slideContainer = document.querySelector('.slide-container');
    const prevBtn = document.querySelector('.slide-btn.prev');
    const nextBtn = document.querySelector('.slide-btn.next');

    if (!slides.length || !slideContainer) return;

    // Preload images for smoother transitions
    function preloadImages() {
        slides.forEach(slide => {
            const img = new Image();
            img.src = slide.src;
        });
    }

    function showSlide(index) {
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        const offset = currentSlide * -100;
        slideContainer.style.transform = `translateX(${offset}%)`;
    }

    // Initialize
    preloadImages();
    showSlide(0);

    // Event Listeners
    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));

    // Optimize auto-advance
    let slideInterval;
    
    function startSlideshow() {
        slideInterval = setInterval(() => showSlide(currentSlide + 1), 5000);
    }

    function stopSlideshow() {
        clearInterval(slideInterval);
    }

    slideContainer.addEventListener('mouseenter', stopSlideshow);
    slideContainer.addEventListener('mouseleave', startSlideshow);

    startSlideshow();
});