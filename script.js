// Basic JavaScript for your website
console.log("Welcome to my website!");

// Add some interactivity when the page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log("Page fully loaded!");
    
    // Sticky Navbar Scroll Effect
    const stickyNavbar = document.querySelector('.sticky-navbar');
    
    if (stickyNavbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                stickyNavbar.classList.add('scrolled');
            } else {
                stickyNavbar.classList.remove('scrolled');
            }
        });
    }
    
    // Hamburger Menu Functionality for Sticky Navbar
    const hamburgerMenu = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburgerMenu && navLinks) {
        hamburgerMenu.addEventListener('click', function() {
            // Toggle active class on hamburger menu
            hamburgerMenu.classList.toggle('active');
            
            // Toggle active class on navigation
            navLinks.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        const stickyNavLinks = document.querySelectorAll('.nav-links a');
        stickyNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburgerMenu.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideNav = navLinks.contains(event.target);
            const isClickOnHamburger = hamburgerMenu.contains(event.target);
            
            if (!isClickInsideNav && !isClickOnHamburger) {
                hamburgerMenu.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
        
        // Close menu when window is resized to desktop size
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                hamburgerMenu.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    }
    
    // Navigation Menu Functionality for Sticky Navbar
    const allNavLinks = document.querySelectorAll('.nav-links a');
    
    // Add active class to current section and smooth scroll
    allNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            allNavLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
            
            // Smooth scroll to section with offset for sticky navbar
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const navbarHeight = document.querySelector('.sticky-navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Highlight active section on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navbarHeight = document.querySelector('.sticky-navbar').offsetHeight;
        const scrollPos = window.scrollY + navbarHeight + 50;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                allNavLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    // Add click event to images for simple interaction
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('click', function() {
            console.log('Image clicked:', this.alt || this.src);
        });
    });
    
    // Header no longer has hover effects - keeping clean white background
    
    // Service items animation on hover
    const serviceItems = document.querySelectorAll('.service-item');
    serviceItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});
