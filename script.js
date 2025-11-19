// Données des services
const services = [
    {
        id: 1,
        name: "Animation d'Événements",
        description: "Animateurs et animatrices professionnels pour dynamiser vos événements et créer une ambiance unique.",
        icon: "fas fa-microphone-alt",
        category: "animation",
        features: ["Animation complète", "Ambiance assurée", "Personnel qualifié", "Adapté à tout type d'événement"]
    },
    {
        id: 2,
        name: "Planification d'Événements",
        description: "Gestion complète de vos événements de la conception à la réalisation.",
        icon: "fas fa-calendar-check",
        category: "planification",
        features: ["Organisation sur mesure", "Gestion logistique", "Coordination complète", "Suivi personnalisé"]
    },
    {
        id: 3,
        name: "Décoration Événementielle",
        description: "Création d'ambiances visuelles uniques et mémorables pour vos événements.",
        icon: "fas fa-palette",
        category: "decoration",
        features: ["Décoration sur thème", "Ambiance personnalisée", "Matériel qualité", "Installation professionnelle"]
    },
    {
        id: 4,
        name: "Marketing Digital",
        description: "Stratégies digitales innovantes pour booster votre visibilité en ligne.",
        icon: "fas fa-chart-line",
        category: "digital",
        features: ["Stratégie réseaux sociaux", "Référencement SEO", "Publicité en ligne", "Analyse de performance"]
    },
    {
        id: 5,
        name: "Graphisme & Design",
        description: "Designs créatifs et professionnels pour votre identité visuelle.",
        icon: "fas fa-pencil-alt",
        category: "creatif",
        features: ["Identité visuelle", "Charte graphique", "Supports print & digital", "Design responsive"]
    },
    {
        id: 6,
        name: "Photographie & Vidéo",
        description: "Capturer les moments importants de vos événements avec professionnalisme.",
        icon: "fas fa-camera",
        category: "creatif",
        features: ["Reportage photo", "Vidéo événementielle", "Montage professionnel", "Livraison rapide"]
    },
    {
        id: 7,
        name: "Formation & Coaching",
        description: "Accompagnement des jeunes dans le développement de leurs talents.",
        icon: "fas fa-graduation-cap",
        category: "formation",
        features: ["Formation personnalisée", "Coaching individuel", "Ateliers pratiques", "Suivi continu"]
    },
    {
        id: 8,
        name: "Conseil en Communication",
        description: "Stratégies de communication sur mesure pour votre structure.",
        icon: "fas fa-comments",
        category: "conseil",
        features: ["Audit communication", "Stratégie de marque", "Relations presse", "Plan média"]
    }
];

// Variables globales
let currentSearchTerm = '';
let currentFilter = 'all';
let allServices = [...services];

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeServices();
    setupEventListeners();
    setupSmoothScrolling();
    initializeCounter();
});

// Initialiser l'affichage des services
function initializeServices() {
    const servicesGrid = document.getElementById('servicesGrid');
    if (!servicesGrid) return;
    
    servicesGrid.innerHTML = services.map(service => `
        <div class="service-card" data-category="${service.category}" data-id="${service.id}">
            <div class="service-icon">
                <i class="${service.icon}"></i>
            </div>
            <h3>${service.name}</h3>
            <p>${service.description}</p>
            <div class="service-details">
                <ul class="service-features">
                    ${service.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
                <button class="btn-whatsapp" onclick="contactWhatsApp('${service.name}')">
                    <i class="fab fa-whatsapp"></i> Demander ce service
                </button>
            </div>
        </div>
    `).join('');

    // Ajouter les événements aux cartes de service
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('click', function(e) {
            // Ne pas déclencher si on clique sur le bouton WhatsApp
            if (!e.target.closest('.btn-whatsapp')) {
                this.classList.toggle('active');
            }
        });
    });
}

// Configurer les écouteurs d'événements
function setupEventListeners() {
    // Recherche en temps réel
    const searchInput = document.getElementById('serviceSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            currentSearchTerm = e.target.value;
            if (currentSearchTerm.length > 2) {
                performSearch();
            } else if (currentSearchTerm.length === 0) {
                clearSearchResults();
                displayServices(allServices);
            }
        });

        // Recherche avec la touche Entrée
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }

    // Filtres par catégorie
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            // Retirer la classe active de tous les boutons
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');
            
            currentFilter = this.dataset.filter;
            filterServices();
        });
    });

    // Navigation mobile
    const hamburger = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ul');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            const isVisible = navMenu.style.display === 'flex';
            navMenu.style.display = isVisible ? 'none' : 'flex';
        });
    }

    // Formulaire de contact
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactForm();
        });
    }

    // Fermer le menu mobile en cliquant à l'extérieur
    document.addEventListener('click', function(e) {
        const navMenu = document.querySelector('nav ul');
        const hamburger = document.querySelector('.menu-toggle');
        if (window.innerWidth <= 768 && navMenu && hamburger && 
            !e.target.closest('nav') && !e.target.closest('.menu-toggle')) {
            navMenu.style.display = 'none';
        }
    });

    // Gestion du scroll pour la navigation
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (!header) return;
        
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
            header.style.padding = '0.8rem 2rem';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
            header.style.padding = '1.2rem 2rem';
        }
    });

    // Gestion responsive du menu
    window.addEventListener('resize', updateMenu);
}

// Recherche de services
function performSearch() {
    if (currentSearchTerm.length < 3) {
        clearSearchResults();
        return;
    }

    const searchTerm = currentSearchTerm.toLowerCase();
    const results = allServices.filter(service => 
        service.name.toLowerCase().includes(searchTerm) ||
        service.description.toLowerCase().includes(searchTerm) ||
        service.category.toLowerCase().includes(searchTerm) ||
        service.features.some(feature => feature.toLowerCase().includes(searchTerm))
    );

    displaySearchResults(results);
}

// Filtrer les services par catégorie
function filterServices() {
    let filteredServices = allServices;
    
    if (currentFilter !== 'all') {
        filteredServices = allServices.filter(service => 
            service.category === currentFilter
        );
    }
    
    if (currentSearchTerm.length > 2) {
        const searchTerm = currentSearchTerm.toLowerCase();
        filteredServices = filteredServices.filter(service => 
            service.name.toLowerCase().includes(searchTerm) ||
            service.description.toLowerCase().includes(searchTerm)
        );
    }
    
    displayServices(filteredServices);
}

// Filtrer les services par catégorie (pour les liens du footer)
function filterServicesByCategory(category) {
    event.preventDefault();
    
    // Retirer la classe active de tous les boutons
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    // Ajouter la classe active au bouton correspondant
    const targetBtn = document.querySelector(`.filter-btn[data-filter="${category}"]`);
    if (targetBtn) {
        targetBtn.classList.add('active');
    }
    
    currentFilter = category;
    filterServices();
    scrollToSection('services');
}

// Afficher les services
function displayServices(servicesToShow) {
    const servicesGrid = document.getElementById('servicesGrid');
    if (!servicesGrid) return;
    
    if (servicesToShow.length === 0) {
        servicesGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>Aucun service trouvé</h3>
                <p>Essayez de modifier vos critères de recherche ou de filtre</p>
                <button class="btn-primary" onclick="clearFilters()">
                    <i class="fas fa-times"></i> Effacer les filtres
                </button>
            </div>
        `;
        return;
    }

    servicesGrid.innerHTML = servicesToShow.map(service => `
        <div class="service-card fade-in" data-category="${service.category}" data-id="${service.id}">
            <div class="service-icon">
                <i class="${service.icon}"></i>
            </div>
            <h3>${service.name}</h3>
            <p>${service.description}</p>
            <div class="service-details">
                <ul class="service-features">
                    ${service.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
                <button class="btn-whatsapp" onclick="contactWhatsApp('${service.name}')">
                    <i class="fab fa-whatsapp"></i> Demander ce service
                </button>
            </div>
        </div>
    `).join('');

    // Réattacher les événements
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.btn-whatsapp')) {
                this.classList.toggle('active');
            }
        });
    });
}

// Afficher les résultats de recherche
function displaySearchResults(results) {
    const resultsContainer = document.getElementById('searchResults');
    if (!resultsContainer) return;
    
    if (results.length === 0) {
        resultsContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>Aucun service trouvé pour "${currentSearchTerm}"</h3>
                <p>Essayez avec d'autres termes comme "animation", "digital", "décoration"...</p>
                <button class="btn-primary" onclick="clearFilters()">
                    <i class="fas fa-times"></i> Effacer la recherche
                </button>
            </div>
        `;
        return;
    }

    resultsContainer.innerHTML = `
        <div class="search-results-header">
            <h3 style="text-align: center; margin-bottom: 2rem; color: var(--dark);">${results.length} service(s) trouvé(s) pour "${currentSearchTerm}"</h3>
        </div>
        <div class="results-grid">
            ${results.map(service => `
                <div class="result-card fade-in">
                    <div class="result-icon">
                        <i class="${service.icon}"></i>
                    </div>
                    <div class="result-content">
                        <h4>${service.name}</h4>
                        <p>${service.description}</p>
                        <span class="result-category">${service.category}</span>
                        <button class="btn-whatsapp" onclick="contactWhatsApp('${service.name}')">
                            <i class="fab fa-whatsapp"></i> Demander ce service
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Effacer les filtres et recherche
function clearFilters() {
    currentSearchTerm = '';
    currentFilter = 'all';
    const searchInput = document.getElementById('serviceSearch');
    if (searchInput) searchInput.value = '';
    
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === 'all') {
            btn.classList.add('active');
        }
    });
    
    clearSearchResults();
    displayServices(allServices);
}

// Effacer les résultats de recherche
function clearSearchResults() {
    const resultsContainer = document.getElementById('searchResults');
    if (resultsContainer) {
        resultsContainer.innerHTML = '';
    }
}

// Défilement fluide
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Fermer le menu mobile après clic
                const navMenu = document.querySelector('nav ul');
                if (window.innerWidth <= 768 && navMenu) {
                    navMenu.style.display = 'none';
                }
            }
        });
    });
}

// Fonction pour faire défiler vers une section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Compteur animé pour la vision
function initializeCounter() {
    const counterElement = document.getElementById('youngCounter');
    if (!counterElement) return;
    
    const targetNumber = 1000;
    let currentNumber = 0;
    const duration = 3000;
    const increment = targetNumber / (duration / 16);

    // Observer pour déclencher l'animation quand la section est visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounterAnimation();
                observer.unobserve(entry.target);
            }
        });
    });

    const visionSection = document.querySelector('#vision');
    if (visionSection) {
        observer.observe(visionSection);
    }

    function startCounterAnimation() {
        const timer = setInterval(() => {
            currentNumber += increment;
            if (currentNumber >= targetNumber) {
                currentNumber = targetNumber;
                clearInterval(timer);
            }
            counterElement.textContent = Math.floor(currentNumber).toLocaleString();
        }, 16);
    }
}

// Gestion du formulaire de contact
function handleContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    const formData = new FormData(form);
    
    // Simulation d'envoi
    const formValues = {
        nom: form.querySelector('input[type="text"]').value,
        email: form.querySelector('input[type="email"]').value,
        sujet: form.querySelectorAll('input[type="text"]')[1].value,
        message: form.querySelector('textarea').value
    };
    
    console.log('Message envoyé:', formValues);
    
    // Afficher un message de confirmation
    showNotification('Message envoyé avec succès ! Nous vous répondrons rapidement.', 'success');
    form.reset();
}

// Fonction de notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check' : 'info'}-circle"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Supprimer après 5 secondes
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Gestion responsive du menu
function updateMenu() {
    const nav = document.querySelector('nav ul');
    if (!nav) return;
    
    if (window.innerWidth > 768) {
        nav.style.display = 'flex';
    } else {
        nav.style.display = 'none';
    }
}

// Fonction pour ouvrir WhatsApp
function openWhatsApp() {
    const phoneNumber = "22898090470"; // Numéro sans le +
    const message = "Bonjour Fleurbielieve ! Je souhaiterais obtenir plus d'informations sur vos services.";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// Fonction pour contacter via WhatsApp avec un service spécifique
function contactWhatsApp(serviceName) {
    const phoneNumber = "22898090470"; // Numéro sans le +
    const message = `Bonjour Fleurbielieve ! Je suis intéressé(e) par votre service "${serviceName}". Pourriez-vous me donner plus d'informations ?`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// Empêcher la propagation des événements pour les boutons WhatsApp
document.addEventListener('DOMContentLoaded', function() {
    document.addEventListener('click', function(e) {
        if (e.target.closest('.btn-whatsapp')) {
            e.stopPropagation();
        }
    });
});