flatpickr("#checkIn, #checkOut", {
            dateFormat: "Y-m-d",
            minDate: "today"
        });
        
        function scrollToSection(sectionId) {
            document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
        }
        

        function openModal(imageId) {
    const modal = new bootstrap.Modal(document.getElementById('galleryModal'));
    
    // USE YOUR LOCAL IMAGES
    let imageSrc = '';
    if (imageId === '1') {
        imageSrc = 'Image/gallery1.jpg';
    } else if (imageId === '2') {
        imageSrc = 'Image/gallery2.webp';
    } else if (imageId === '3') {
        imageSrc = 'Image/gallery3.jpg';
    }
    
    document.getElementById('modalImage').src = imageSrc;
    document.getElementById('modalDescription').textContent = `Gallery Image ${imageId}`;
    modal.show();
}

       // Map centered on Batangas, Philippines
const map = L.map('mapContainer').setView([13.7565, 121.0583], 12);
// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);
// Add a marker for Batangas City
const batangasMarker = L.marker([13.7565, 121.0583]).addTo(map);
batangasMarker.bindPopup("<b>Batangas City</b><br>Philippines").openPopup();
// Optional: Add a circle to highlight the area
L.circle([13.7565, 121.0583], {
    color: 'var(--primary-color)',
    fillColor: 'var(--primary-color)',
    fillOpacity: 0.1,
    radius: 5000
}).addTo(map);
        
        document.getElementById('bookingForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Booking submitted successfully!');
        });
        
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Message sent successfully!');
        });
        
        const navbar = document.querySelector('.navbar');
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

// Add this to your script.js
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 20);
}

