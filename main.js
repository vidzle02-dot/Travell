// 1. Initial Loader Fade
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 1000);
    }
});

// Top Navigation Scroll Effect
const topNav = document.querySelector('.top-nav');
if (topNav) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            topNav.classList.add('scrolled');
        } else {
            topNav.classList.remove('scrolled');
        }
    });
}

// 2. Custom Cursor
const cursor = document.getElementById('cursor');
if (cursor) {
    const hoverables = document.querySelectorAll('.hoverable, a, button, input, select, textarea');
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // For Hero Parallax
        const heroFilmstrip = document.querySelector('.filmstrip');
        if (heroFilmstrip) {
            const xOffset = (window.innerWidth / 2 - mouseX) * 0.05;
            const yOffset = (window.innerHeight / 2 - mouseY) * 0.05;
            heroFilmstrip.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        }
    });

    // Cursor Lag Animation Loop
    function animateCursor() {
        let dx = mouseX - cursorX;
        let dy = mouseY - cursorY;
        cursorX += dx * 0.2; // Ease factor
        cursorY += dy * 0.2;
        cursor.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect for cursor
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
    });
}

// 3. Scroll Reveals with IntersectionObserver
const revealElements = document.querySelectorAll('.reveal');
if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    revealElements.forEach(el => revealObserver.observe(el));
}

// 4. Scroll-Driven Story Section
const storyContainer = document.getElementById('story-trigger');
if (storyContainer) {
    const bgs = [
        document.getElementById('bg-1'),
        document.getElementById('bg-2'),
        document.getElementById('bg-3'),
        document.getElementById('bg-4'),
        document.getElementById('bg-5')
    ];
    const texts = [
        document.getElementById('text-1'),
        document.getElementById('text-2'),
        document.getElementById('text-3'),
        document.getElementById('text-4'),
        document.getElementById('text-5')
    ];
    const dots = [
        document.getElementById('dot-1'),
        document.getElementById('dot-2'),
        document.getElementById('dot-3'),
        document.getElementById('dot-4'),
        document.getElementById('dot-5')
    ];

    window.addEventListener('scroll', () => {
        const rect = storyContainer.getBoundingClientRect();
        const scrollDistance = -rect.top;
        const scrollRange = rect.height - window.innerHeight;
        
        if(scrollDistance >= 0 && scrollDistance <= scrollRange) {
            let progress = scrollDistance / scrollRange;
            let chapterIndex = Math.floor(progress * 5); // 5 items
            if(chapterIndex < 0) chapterIndex = 0;
            if(chapterIndex > 4) chapterIndex = 4;

            bgs.forEach((bg, i) => { if(bg) bg.classList.toggle('active', i === chapterIndex) });
            texts.forEach((text, i) => { if(text) text.classList.toggle('active', i === chapterIndex) });
            dots.forEach((dot, i) => { if(dot) dot.classList.toggle('active', i === chapterIndex) });
        }
    });
}

// 5. Counter Animation for Stats
const counters = document.querySelectorAll('.counter');
const statsSection = document.getElementById('stats');
let hasCounted = false;

if (statsSection && counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting && !hasCounted) {
            hasCounted = true;
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000; // 2 seconds
                const start = performance.now();
                
                const updateCounter = (currentTime) => {
                    const elapsed = currentTime - start;
                    const progress = Math.min(elapsed / duration, 1);
                    const easeOut = 1 - Math.pow(1 - progress, 3);
                    const currentVal = Math.floor(easeOut * target);
                    
                    counter.innerText = currentVal > 999 ? currentVal.toLocaleString() : currentVal;
                    
                    if(progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target > 999 ? target.toLocaleString() + "+" : target + (target === 98 ? "%" : "+");
                    }
                };
                requestAnimationFrame(updateCounter);
            });
        }
    }, { threshold: 0.5 });
    
    counterObserver.observe(statsSection);
}

// 6. Particles Animation for CTA
const canvas = document.getElementById('particles');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    let numParticles = 30;

    function resizeCanvas() {
        const parent = canvas.parentElement;
        canvas.width = parent.offsetWidth;
        canvas.height = parent.offsetHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedY = Math.random() * 1 + 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.y -= this.speedY;
            if (this.y < 0) {
                this.y = canvas.height;
                this.x = Math.random() * canvas.width;
            }
        }
        draw() {
            ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        for (let i = 0; i < numParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();
}

// Booking Modal Logic (Only keep if still using it somewhere, else we have a dedicated booking page)
// We will transition to a dedicated booking page, so let's set up the logic for booking.html steps here as well.
const bookingFlow = document.getElementById('booking-flow');
let currentStep = 1;

window.goToStep = function(step) {
    document.querySelectorAll('.booking-step').forEach((el, index) => {
        el.classList.toggle('active', index === step - 1);
    });
    document.querySelectorAll('.progress-dot').forEach((el, index) => {
        el.classList.toggle('active', index < step);
    });
    currentStep = step;
    
    // Scroll to top of booking flow smoothly
    if (bookingFlow) {
        bookingFlow.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

window.nextStep = (step) => goToStep(step);
window.prevStep = (step) => goToStep(step);

window.selectTier = (el) => {
    document.querySelectorAll('.tier-card').forEach(card => card.classList.remove('selected'));
    el.classList.add('selected');
};

window.confirmBooking = () => {
    const btn = document.querySelector('#step-4 .cta-btn');
    if (btn) {
        btn.innerText = "Processing...";
        btn.style.opacity = 0.7;
        setTimeout(() => {
            goToStep(5);
            btn.innerText = "Confirm Booking";
            btn.style.opacity = 1;
        }, 1500);
    }
};

// Destination Page Logic
// Set the destination title dynamically based on URL parameter if it exists
const destTitleParams = new URLSearchParams(window.location.search);
const place = destTitleParams.get('place');
if (place) {
    const destHeroTitle = document.getElementById('dest-hero-title');
    if (destHeroTitle) {
        destHeroTitle.innerHTML = place.replace('-', ' ') + `<br><span style="font-size: 0.3em; font-family: 'DM Sans', sans-serif; font-weight: 500; letter-spacing: 0.3em; text-transform: uppercase; color: var(--accent-gold); display: block; margin-top: 1rem;">Destination</span>`;
    }
}

// 7. Journey Map SVG Animation (Index & Destination)
function initJourneyMap() {
    // Index Page Map
    const pathIndex = document.getElementById('journey-path-active');
    const travelerIndex = document.getElementById('journey-traveler');
    const sectionIndex = document.querySelector('.how-it-works');
    
    if (pathIndex && travelerIndex && sectionIndex) {
        const pathLength = pathIndex.getTotalLength();
        pathIndex.style.strokeDasharray = pathLength;
        pathIndex.style.strokeDashoffset = pathLength;

        window.addEventListener('scroll', () => {
            const rect = sectionIndex.getBoundingClientRect();
            const startOffset = window.innerHeight;
            const endOffset = window.innerHeight * 0.2;
            let progress = (startOffset - rect.top) / (startOffset - endOffset);
            if (progress < 0) progress = 0;
            if (progress > 1) progress = 1;
            
            pathIndex.style.strokeDashoffset = pathLength - (pathLength * progress);
            const point = pathIndex.getPointAtLength(pathLength * progress);
            travelerIndex.setAttribute('transform', `translate(${point.x}, ${point.y})`);
        });
    }

    // Destination Page Map
    const pathDest = document.getElementById('dest-path-active');
    const travelerDest = document.getElementById('dest-traveler');
    const sectionDest = document.getElementById('dest-journey');
    
    if (pathDest && travelerDest && sectionDest) {
        const pathLength = pathDest.getTotalLength();
        pathDest.style.strokeDasharray = pathLength;
        pathDest.style.strokeDashoffset = pathLength;

        window.addEventListener('scroll', () => {
            const rect = sectionDest.getBoundingClientRect();
            const startOffset = window.innerHeight * 0.8;
            const endOffset = window.innerHeight * 0.2;
            const totalScrollDistance = rect.height; // How much scroll range we want
            
            let progress = (startOffset - rect.top) / totalScrollDistance;
            if (progress < 0) progress = 0;
            if (progress > 1) progress = 1;
            
            pathDest.style.strokeDashoffset = pathLength - (pathLength * progress);
            const point = pathDest.getPointAtLength(pathLength * progress);
            travelerDest.setAttribute('transform', `translate(${point.x}, ${point.y})`);
        });
    }

    // Video Intersection Observer
    const videos = document.querySelectorAll('.place-video');
    if (videos.length > 0) {
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.play().catch(e => console.log('Video autoplay blocked:', e));
                } else {
                    entry.target.pause();
                }
            });
        }, { threshold: 0.3 });

        videos.forEach(video => {
            videoObserver.observe(video);
        });
    }
}

document.addEventListener('DOMContentLoaded', initJourneyMap);
