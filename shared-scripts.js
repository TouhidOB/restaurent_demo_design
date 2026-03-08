/* ============ SHARED RESTAURANT WEBSITE SCRIPTS ============ */
// Init AOS
AOS.init({ duration: 800, once: true, offset: 80 });

// Skeleton Loader
window.addEventListener('load', function() {
    setTimeout(function() {
        var sk = document.getElementById('skeletonLoader');
        if (sk) sk.classList.add('hidden');
    }, 800);
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    var nav = document.getElementById('mainNav');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
});

// Parallax effect
window.addEventListener('scroll', function() {
    document.querySelectorAll('[data-parallax]').forEach(function(el) {
        el.style.transform = 'translateY(' + -(window.scrollY * 0.3) + 'px)';
    });
});

// Counter animation
var counters = document.querySelectorAll('.counter');
var counterObserved = false;
var counterSection = document.querySelector('.counter-section');
if (counterSection && counters.length > 0) {
    var counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting && !counterObserved) {
                counterObserved = true;
                counters.forEach(function(counter) {
                    var target = parseInt(counter.getAttribute('data-target'));
                    var duration = 2000;
                    var step = target / (duration / 16);
                    var current = 0;
                    var timer = setInterval(function() {
                        current += step;
                        if (current >= target) {
                            counter.textContent = target.toLocaleString();
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(current).toLocaleString();
                        }
                    }, 16);
                });
            }
        });
    }, { threshold: 0.5 });
    counterObserver.observe(counterSection);
}

// Menu filter
document.querySelectorAll('.filter-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filter = btn.getAttribute('data-filter');
        document.querySelectorAll('#dishGrid > div[data-category]').forEach(function(dish) {
            if (filter === 'all' || dish.getAttribute('data-category') === filter) {
                dish.style.display = '';
                dish.style.animation = 'fadeIn 0.5s ease';
            } else {
                dish.style.display = 'none';
            }
        });
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
        e.preventDefault();
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            var navCollapse = document.getElementById('navMenu');
            if (navCollapse && navCollapse.classList.contains('show')) {
                new bootstrap.Collapse(navCollapse).hide();
            }
        }
    });
});
