// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
    }
});

// Project Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        projectCards.forEach(card => {
            if (filterValue === 'all') {
                card.classList.remove('hidden');
                card.style.animation = 'fadeInUp 0.5s ease';
            } else {
                const cardCategory = card.getAttribute('data-category');
                if (cardCategory === filterValue) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    card.classList.add('hidden');
                }
            }
        });
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Create mailto link (you can replace this with actual form submission)
    const mailtoLink = `mailto:khaled2182002@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Message Sent!';
    submitButton.style.background = '#10b981';
    
    // Reset form
    contactForm.reset();
    
    // Reset button after 3 seconds
    setTimeout(() => {
        submitButton.textContent = originalText;
        submitButton.style.background = '';
    }, 3000);
});

// Add active state to navigation based on scroll position
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Add typing effect to hero title (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Preload critical images
function preloadImage(src) {
    const img = new Image();
    img.src = src;
    return img;
}

// Preload hero image immediately
const heroImage = document.querySelector('.hero-photo');
if (heroImage && heroImage.src) {
    preloadImage(heroImage.src);
}

// Initialize animations on page load
window.addEventListener('load', () => {
    // Add fade-in animation to hero section
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(20px)';
        setTimeout(() => {
            heroContent.style.transition = 'opacity 1s ease, transform 1s ease';
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 100);
    }
    
    // Ensure all images are visible after page load
    document.querySelectorAll('img').forEach(img => {
        if (img.complete) {
            img.style.opacity = '1';
        }
    });
});

// Add hover effect to skill tags
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    tag.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Add parallax effect to hero section (optional)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Project Gallery Data
const projectGalleries = {
    'qr-menu-resto': {
        title: 'QR Menu Resto - Complete Restaurant Management System',
        images: [
            { src: 'images/QrMenuResto/Menu.png', alt: 'Menu Interface' },
            { src: 'images/QrMenuResto/QrCodeGenerartor.png', alt: 'QR Code Generator' },
            { src: 'images/QrMenuResto/MenuEditor.png', alt: 'Menu Editor' },
            { src: 'images/QrMenuResto/Staff&TablesManagerment.png', alt: 'Staff & Tables Management' },
            { src: 'images/QrMenuResto/ResDashboard.png', alt: 'Restaurant Dashboard' },
            { src: 'images/QrMenuResto/AddRestaurant.png', alt: 'Add Restaurant' },
            { src: 'images/QrMenuResto/AdminDashboard.png', alt: 'Admin Dashboard' },
            { src: 'images/QrMenuResto/Login.png', alt: 'Login Screen' }
        ]
    },
    'smm-ecommerce': {
        title: 'SMM Ecommerce Platform',
        images: [
            { src: 'images/SmmEcommerce/Home.png', alt: 'Home Page' },
            { src: 'images/SmmEcommerce/AdminDashboard.png', alt: 'Admin Dashboard' },
            { src: 'images/SmmEcommerce/Adminlogin.png', alt: 'Admin Login' },
            { src: 'images/SmmEcommerce/Services.png', alt: 'Services Page' },
            { src: 'images/SmmEcommerce/Signin.png', alt: 'Sign In' },
            { src: 'images/SmmEcommerce/Signup.png', alt: 'Sign Up' }
        ]
    },
    'gym-fitness': {
        title: 'Gym Fitness Mobile App',
        images: [
            { src: 'images/GymFitness/Home.png', alt: 'Home Screen' },
            { src: 'images/GymFitness/Home2.png', alt: 'Home Screen 2' },
            { src: 'images/GymFitness/ExerciseLayout.png', alt: 'Exercise Layout' },
            { src: 'images/GymFitness/ExerciseLayout2.png', alt: 'Exercise Layout 2' },
            { src: 'images/GymFitness/Login.png', alt: 'Login Screen' },
            { src: 'images/GymFitness/Signup.png', alt: 'Sign Up Screen' }
        ]
    },
    'novalife-rp': {
        title: 'NovaLife RP Registration Site',
        images: [
            { src: 'images/SiteDinscriptionNovaLifeRP/Home.png', alt: 'Home Page' },
            { src: 'images/SiteDinscriptionNovaLifeRP/Shop.png', alt: 'Shop Page' },
            { src: 'images/SiteDinscriptionNovaLifeRP/StaffApplication.png', alt: 'Staff Application' },
            { src: 'images/SiteDinscriptionNovaLifeRP/Whitelistapplication.png', alt: 'Whitelist Application' },
            { src: 'images/SiteDinscriptionNovaLifeRP/Cardealer.png', alt: 'Car Dealer' }
        ]
    },
    'kessthe': {
        title: 'Kessthe.com',
        images: [
            { src: 'images/Kessthe/KesstheHome.png', alt: 'Kessthe Home Page' },
            { src: 'images/Kessthe/AkhbarKessthe.png', alt: 'Kessthe News Page' },
            { src: 'images/Kessthe/SpecificKesstheAkhbar.png', alt: 'Kessthe Article View' },
            { src: 'images/Kessthe/AdminPannel.png', alt: 'Kessthe Admin Panel' }
        ]
    },
    'student-lge': {
        title: 'Student LGE Platform',
        images: [
            { src: 'images/StudentLge/LoginStudentLge.png', alt: 'Login Screen' },
            { src: 'images/StudentLge/StudentHome.png', alt: 'Student Home' },
            { src: 'images/StudentLge/StudentGrade.png', alt: 'Student Grades' },
            { src: 'images/StudentLge/StudentSchedule.png', alt: 'Student Schedule' },
            { src: 'images/StudentLge/PrivateChat.png', alt: 'Private Chat' },
            { src: 'images/StudentLge/GroupChatandSchoolCommunication.png', alt: 'Group Chat & Communication' },
            { src: 'images/StudentLge/PaymentsAdmin.png', alt: 'Payment Management' },
            { src: 'images/StudentLge/AdminLge.png', alt: 'Admin Dashboard' },
            { src: 'images/StudentLge/AttendanceAdmin.png', alt: 'Attendance Management' },
            { src: 'images/StudentLge/ExamManageAdmin.png', alt: 'Exam Management' },
            { src: 'images/StudentLge/ManageClassAdmin.png', alt: 'Class Management' },
            { src: 'images/StudentLge/NotifAdmin.png', alt: 'Notifications' },
            { src: 'images/StudentLge/ProfilEdit.png', alt: 'Profile Edit' },
            { src: 'images/StudentLge/ProfilSearching.png', alt: 'Profile Search' },
            { src: 'images/StudentLge/Register.png', alt: 'Registration Screen' },
            { src: 'images/StudentLge/RequestPasswordReset.png', alt: 'Password Reset' },
            { src: 'images/StudentLge/StudentManageAdmin.png', alt: 'Student Management (Admin)' },
            { src: 'images/StudentLge/UserProfil.png', alt: 'User Profile' }
        ]
    }
};

// Gallery Modal Functionality
const galleryModal = document.getElementById('gallery-modal');
const galleryGrid = document.getElementById('gallery-grid');
const galleryTitle = document.getElementById('gallery-title');
const galleryClose = document.querySelector('.gallery-close');

// Open Gallery Modal
document.querySelectorAll('.view-gallery').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const projectId = button.getAttribute('data-project');
        const project = projectGalleries[projectId];
        
        if (project) {
            galleryTitle.textContent = project.title;
            galleryGrid.innerHTML = '';
            
            project.images.forEach((image, index) => {
                const galleryItem = document.createElement('div');
                galleryItem.className = 'gallery-item';
                
                const img = document.createElement('img');
                img.src = image.src;
                img.alt = image.alt;
                img.loading = 'lazy';
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.3s ease';
                
                img.onload = () => {
                    img.style.opacity = '1';
                };
                
                img.onerror = () => {
                    console.warn('Gallery image failed to load:', image.src);
                    img.style.opacity = '1'; // Show broken image icon
                };
                
                const overlay = document.createElement('div');
                overlay.className = 'gallery-item-overlay';
                overlay.textContent = image.alt;
                
                galleryItem.appendChild(img);
                galleryItem.appendChild(overlay);
                
                galleryItem.addEventListener('click', () => {
                    openLightbox(project.images, index);
                });
                
                galleryGrid.appendChild(galleryItem);
            });
            
            galleryModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close Gallery Modal
galleryClose.addEventListener('click', () => {
    galleryModal.classList.remove('active');
    document.body.style.overflow = '';
});

galleryModal.addEventListener('click', (e) => {
    if (e.target === galleryModal) {
        galleryModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Lightbox Functionality
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxClose = document.querySelector('.lightbox-close');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

let currentImages = [];
let currentIndex = 0;

function openLightbox(images, index = 0) {
    currentImages = images;
    currentIndex = index;
    updateLightbox();
    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    galleryModal.classList.remove('active');
}

function updateLightbox() {
    if (currentImages.length > 0) {
        // Show loading state
        lightboxImage.style.opacity = '0';
        
        // Preload image before setting src
        const img = new Image();
        img.onload = () => {
            lightboxImage.src = currentImages[currentIndex].src;
            lightboxImage.alt = currentImages[currentIndex].alt;
            lightboxImage.style.opacity = '1';
            lightboxImage.style.transition = 'opacity 0.3s ease';
        };
        img.onerror = () => {
            console.warn('Lightbox image failed to load:', currentImages[currentIndex].src);
            lightboxImage.src = currentImages[currentIndex].src; // Still try to show it
            lightboxImage.style.opacity = '1';
        };
        img.src = currentImages[currentIndex].src;
        
        lightboxTitle.textContent = currentImages[currentIndex].alt;
        lightboxCounter.textContent = `${currentIndex + 1} / ${currentImages.length}`;
        
        // Show/hide navigation buttons
        lightboxPrev.style.display = currentIndex > 0 ? 'flex' : 'none';
        lightboxNext.style.display = currentIndex < currentImages.length - 1 ? 'flex' : 'none';
    }
}

function nextImage() {
    if (currentIndex < currentImages.length - 1) {
        currentIndex++;
        updateLightbox();
    }
}

function prevImage() {
    if (currentIndex > 0) {
        currentIndex--;
        updateLightbox();
    }
}

lightboxNext.addEventListener('click', nextImage);
lightboxPrev.addEventListener('click', prevImage);

lightboxClose.addEventListener('click', () => {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = '';
});

lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (lightboxModal.classList.contains('active')) {
        if (e.key === 'ArrowRight') {
            nextImage();
        } else if (e.key === 'ArrowLeft') {
            prevImage();
        } else if (e.key === 'Escape') {
            lightboxModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

// Smooth image loading with better error handling
const images = document.querySelectorAll('img[loading="lazy"]');
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            
            // Check if image is already loaded
            if (img.complete && img.naturalHeight !== 0) {
                img.style.opacity = '1';
                img.style.transition = 'opacity 0.3s ease';
            } else {
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.3s ease';
                
                // Handle successful load
                img.onload = () => {
                    img.style.opacity = '1';
                };
                
                // Handle load errors - show image anyway after a delay
                img.onerror = () => {
                    console.warn('Image failed to load:', img.src);
                    img.style.opacity = '1'; // Show broken image icon
                };
                
                // Fallback: show image after 2 seconds even if onload doesn't fire
                setTimeout(() => {
                    if (img.style.opacity === '0') {
                        img.style.opacity = '1';
                    }
                }, 2000);
            }
            
            observer.unobserve(img);
        }
    });
}, {
    rootMargin: '50px' // Start loading images 50px before they enter viewport
});

images.forEach(img => {
    // Set initial opacity for better UX
    img.style.opacity = '0';
    imageObserver.observe(img);
});

