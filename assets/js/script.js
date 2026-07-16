// Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Navbar background change on scroll
        window.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        });

        // Form submission
        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Create mailto link
            const mailtoLink = `mailto:giefouba@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Nom: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
            
            // Open email client
            window.location.href = mailtoLink;
            
            // Show success message
            alert('Votre client email va s\'ouvrir pour envoyer le message.');
            
            // Reset form
            this.reset();
        });

        // Animation on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe service cards
        document.querySelectorAll('.service-card').forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });

        // Mobile menu toggle (basic functionality)
        const mobileMenu = document.querySelector('.mobile-menu');
        const navLinks = document.querySelector('.nav-links');
        
        mobileMenu.addEventListener('click', function() {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });


         // Filtres par catégorie
    document.querySelectorAll('.filter-btn').forEach(button => {
      button.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const category = button.getAttribute('data-category');
        const items = document.querySelectorAll('.project-item');

        // Cacher tous les éléments
        items.forEach(item => {
          item.style.display = 'none';
          item.classList.remove('visible');
        });

        // Afficher ceux de la catégorie
        setTimeout(() => {
          items.forEach(item => {
            if (category === 'all' || item.getAttribute('data-category') === category) {
              item.style.display = 'block';
              // Animation d'apparition différée
              setTimeout(() => {
                item.classList.add('visible');
              }, 50);
            }
          });
        }, 100);
      });
    });

    // Carrousel
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const items = document.querySelectorAll('.project-item');
    
    const itemWidth = 280 + 24; // largeur + margin
    let currentIndex = 0;
    const visibleCount = Math.floor(track.parentElement.clientWidth / itemWidth);
    const totalItems = items.length;
    const maxIndex = totalItems - visibleCount;

    function updateCarrousel() {
      track.style.transform = `translateX(${-currentIndex * itemWidth}px)`;
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex >= maxIndex;
    }

    nextBtn.addEventListener('click', () => {
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateCarrousel();
      }
    });

    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateCarrousel();
      }
    });

    // Initialiser
    window.addEventListener('load', updateCarrousel);
    window.addEventListener('resize', () => {
      const newVisibleCount = Math.floor(track.parentElement.clientWidth / itemWidth);
      const newMaxIndex = totalItems - newVisibleCount;
      if (currentIndex > newMaxIndex) {
        currentIndex = Math.max(0, newMaxIndex);
      }
      updateCarrousel();
    });

    // Afficher tous les projets au départ
    document.querySelector('[data-category="all"]').click();