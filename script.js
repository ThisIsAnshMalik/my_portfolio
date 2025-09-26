// Personal Portfolio Data
const projects = [
    {
        id: 1,
        title: "Flutter E-Commerce App",
        description: "A comprehensive e-commerce mobile application built with Flutter featuring user authentication, product catalog, shopping cart, and payment integration.",
        category: "flutter",
        image: "fas fa-shopping-cart",
        technologies: ["Flutter", "Dart", "Firebase", "Provider", "Stripe"],
        liveUrl: "https://play.google.com/store/apps/details?id=com.example.ecommerce",
        githubUrl: "https://github.com/ansh/flutter-ecommerce-app",
        featured: true
    },
    {
        id: 2,
        title: "Task Management Flutter App",
        description: "A collaborative task management application with real-time synchronization, team collaboration features, and offline support.",
        category: "flutter",
        image: "fas fa-tasks",
        technologies: ["Flutter", "Dart", "Firebase", "Bloc", "SQLite"],
        liveUrl: null,
        githubUrl: "https://github.com/ansh/task-manager-flutter",
        featured: true
    },
    {
        id: 3,
        title: "Weather Forecast App",
        description: "A beautiful weather application with location-based forecasts, interactive maps, and detailed weather analytics.",
        category: "flutter",
        image: "fas fa-cloud-sun",
        technologies: ["Flutter", "Dart", "OpenWeather API", "Provider", "Google Maps"],
        liveUrl: "https://play.google.com/store/apps/details?id=com.example.weather",
        githubUrl: "https://github.com/ansh/weather-flutter-app",
        featured: true
    },
    {
        id: 4,
        title: "Personal Portfolio Website",
        description: "A responsive portfolio website showcasing my projects, skills, and experience with modern web technologies.",
        category: "web",
        image: "fas fa-laptop-code",
        technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Font Awesome"],
        liveUrl: "https://ansh-portfolio.netlify.app",
        githubUrl: "https://github.com/ansh/personal-portfolio",
        featured: true
    },
    {
        id: 5,
        title: "React Todo Application",
        description: "A modern todo application built with React featuring drag-and-drop functionality, categories, and local storage.",
        category: "web",
        image: "fas fa-check-circle",
        technologies: ["React", "JavaScript", "CSS3", "Local Storage", "React DnD"],
        liveUrl: "https://ansh-react-todo.netlify.app",
        githubUrl: "https://github.com/ansh/react-todo-app",
        featured: false
    },
    {
        id: 6,
        title: "Node.js REST API",
        description: "A scalable REST API built with Node.js and Express featuring JWT authentication, rate limiting, and comprehensive documentation.",
        category: "backend",
        image: "fas fa-server",
        technologies: ["Node.js", "Express", "MongoDB", "JWT", "Swagger"],
        liveUrl: null,
        githubUrl: "https://github.com/ansh/nodejs-rest-api",
        featured: true
    },
    {
        id: 7,
        title: "Flutter News Reader",
        description: "A news aggregation app with offline reading capabilities, push notifications, and personalized content recommendations.",
        category: "flutter",
        image: "fas fa-newspaper",
        technologies: ["Flutter", "Dart", "News API", "Hive", "Push Notifications"],
        liveUrl: "https://play.google.com/store/apps/details?id=com.example.news",
        githubUrl: "https://github.com/ansh/flutter-news-app",
        featured: false
    },
    {
        id: 8,
        title: "Vue.js Dashboard",
        description: "An analytics dashboard built with Vue.js featuring real-time data visualization and interactive charts.",
        category: "web",
        image: "fas fa-chart-line",
        technologies: ["Vue.js", "Chart.js", "Vuex", "Axios", "CSS3"],
        liveUrl: "https://ansh-vue-dashboard.netlify.app",
        githubUrl: "https://github.com/ansh/vue-dashboard",
        featured: false
    }
];

// Tech Stack Data
const techStack = {
    mobile: [
        { name: "Flutter", icon: "fab fa-flutter" },
        { name: "Dart", icon: "fas fa-code" },
        { name: "Firebase", icon: "fab fa-google" },
        { name: "Provider", icon: "fas fa-cogs" },
        { name: "Bloc", icon: "fas fa-layer-group" },
        { name: "SQLite", icon: "fas fa-database" }
    ],
    frontend: [
        { name: "React", icon: "fab fa-react" },
        { name: "Vue.js", icon: "fab fa-vuejs" },
        { name: "JavaScript", icon: "fab fa-js" },
        { name: "HTML5", icon: "fab fa-html5" },
        { name: "CSS3", icon: "fab fa-css3-alt" },
        { name: "Bootstrap", icon: "fab fa-bootstrap" }
    ],
    backend: [
        { name: "Node.js", icon: "fab fa-node-js" },
        { name: "Express", icon: "fas fa-server" },
        { name: "MongoDB", icon: "fas fa-database" },
        { name: "PostgreSQL", icon: "fas fa-database" },
        { name: "JWT", icon: "fas fa-key" },
        { name: "REST API", icon: "fas fa-plug" }
    ],
    tools: [
        { name: "Git", icon: "fab fa-git-alt" },
        { name: "GitHub", icon: "fab fa-github" },
        { name: "VS Code", icon: "fas fa-code" },
        { name: "Android Studio", icon: "fab fa-android" },
        { name: "Postman", icon: "fas fa-rocket" },
        { name: "Figma", icon: "fab fa-figma" }
    ]
};

// Experience Data
const experience = [
    {
        id: 1,
        title: "Senior Flutter Developer",
        company: "Tech Solutions Inc.",
        date: "2022 - Present",
        description: "Leading mobile app development using Flutter, mentoring junior developers, and implementing best practices for scalable mobile applications."
    },
    {
        id: 2,
        title: "Full Stack Developer",
        company: "Digital Innovations Ltd.",
        date: "2021 - 2022",
        description: "Developed web applications using React and Vue.js, built REST APIs with Node.js, and collaborated with cross-functional teams on various projects."
    },
    {
        id: 3,
        title: "Mobile App Developer",
        company: "StartupXYZ",
        date: "2020 - 2021",
        description: "Created mobile applications using Flutter, integrated third-party APIs, and contributed to the development of innovative mobile solutions."
    },
    {
        id: 4,
        title: "Junior Developer",
        company: "WebDev Agency",
        date: "2019 - 2020",
        description: "Started my professional journey developing responsive websites and learning modern web technologies including JavaScript frameworks."
    }
];

// Blog Posts Data
const blogPosts = [
    {
        id: 1,
        title: "Getting Started with Flutter State Management",
        excerpt: "Learn the fundamentals of state management in Flutter applications using Provider, Bloc, and other popular solutions.",
        category: "Flutter",
        date: "2024-01-15",
        readTime: "8 min read",
        image: "fas fa-mobile-alt",
        url: "https://medium.com/@ansh/flutter-state-management-guide"
    },
    {
        id: 2,
        title: "Building Responsive Flutter Apps",
        excerpt: "A comprehensive guide to creating responsive Flutter applications that work seamlessly across different screen sizes.",
        category: "Flutter",
        date: "2024-01-08",
        readTime: "6 min read",
        image: "fas fa-tablet-alt",
        url: "https://medium.com/@ansh/responsive-flutter-apps"
    },
    {
        id: 3,
        title: "Firebase Integration in Flutter",
        excerpt: "Step-by-step tutorial on integrating Firebase services including Authentication, Firestore, and Cloud Functions in Flutter apps.",
        category: "Flutter",
        date: "2024-01-01",
        readTime: "10 min read",
        image: "fas fa-fire",
        url: "https://medium.com/@ansh/firebase-flutter-integration"
    },
    {
        id: 4,
        title: "Flutter Performance Optimization Tips",
        excerpt: "Essential tips and techniques to optimize your Flutter applications for better performance and user experience.",
        category: "Flutter",
        date: "2023-12-25",
        readTime: "7 min read",
        image: "fas fa-tachometer-alt",
        url: "https://medium.com/@ansh/flutter-performance-tips"
    },
    {
        id: 5,
        title: "Creating Custom Flutter Widgets",
        excerpt: "Learn how to create reusable custom widgets in Flutter to improve code organization and maintainability.",
        category: "Flutter",
        date: "2023-12-18",
        readTime: "5 min read",
        image: "fas fa-puzzle-piece",
        url: "https://medium.com/@ansh/custom-flutter-widgets"
    },
    {
        id: 6,
        title: "Flutter Testing Best Practices",
        excerpt: "A guide to implementing comprehensive testing strategies for Flutter applications including unit, widget, and integration tests.",
        category: "Flutter",
        date: "2023-12-11",
        readTime: "9 min read",
        image: "fas fa-vial",
        url: "https://medium.com/@ansh/flutter-testing-guide"
    }
];

// DOM Elements
const projectsGrid = document.getElementById('projectsGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Tech Stack DOM Elements
const mobileTech = document.getElementById('mobile-tech');
const frontendTech = document.getElementById('frontend-tech');
const backendTech = document.getElementById('backend-tech');
const toolsTech = document.getElementById('tools-tech');

// Experience DOM Elements
const experienceTimeline = document.getElementById('experienceTimeline');

// Blog DOM Elements
const blogGrid = document.getElementById('blogGrid');

// State
let currentFilter = 'all';
let currentSearch = '';

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    renderProjects();
    renderTechStack();
    renderExperience();
    renderBlog();
    setupEventListeners();
    setupSmoothScrolling();
});

// Event Listeners
function setupEventListeners() {
    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }

    // Filter functionality
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });

    // Modal functionality
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    window.addEventListener('click', function (event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }

    // Contact form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // Escape key to close modal
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });
}

// Search functionality
function handleSearch(event) {
    currentSearch = event.target.value.toLowerCase();
    renderProjects();
}

// Filter functionality
function handleFilter(event) {
    const category = event.target.dataset.category;
    currentFilter = category;

    // Update active button
    filterButtons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    renderProjects();
}

// Render projects based on current filter and search
function renderProjects() {
    const filteredProjects = projects.filter(project => {
        const matchesCategory = currentFilter === 'all' || project.category === currentFilter;
        const matchesSearch = project.title.toLowerCase().includes(currentSearch) ||
            project.description.toLowerCase().includes(currentSearch) ||
            project.technologies.some(tech => tech.toLowerCase().includes(currentSearch));

        return matchesCategory && matchesSearch;
    });

    if (filteredProjects.length === 0) {
        projectsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 2rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: #9ca3af; margin-bottom: 1rem;"></i>
                <h3 style="color: #6b7280; margin-bottom: 0.5rem;">No projects found</h3>
                <p style="color: #9ca3af;">Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }

    projectsGrid.innerHTML = filteredProjects.map(project => `
        <div class="project-card" onclick="openProjectModal(${project.id})">
            <div class="project-image">
                <i class="${project.image}"></i>
            </div>
            <div class="project-content">
                <span class="project-category">${project.category}</span>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="project-footer">
                    ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" class="project-link primary" onclick="event.stopPropagation();">
                        <i class="fas fa-external-link-alt"></i>Live Demo
                    </a>` : ''}
                    ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" class="project-link secondary" onclick="event.stopPropagation();">
                        <i class="fab fa-github"></i>Source Code
                    </a>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// Open project modal
function openProjectModal(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    modalBody.innerHTML = `
        <div style="padding: 2rem;">
            <div class="project-image" style="height: 150px; margin-bottom: 2rem;">
                <i class="${project.image}"></i>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                <div>
                    <span class="project-category">${project.category}</span>
                    <h2 style="margin: 0.5rem 0; color: #1f2937;">${project.title}</h2>
                    <p style="color: #6b7280; margin-bottom: 1rem;">${project.description}</p>
                </div>
            </div>
            
            <div style="margin: 2rem 0;">
                <h3 style="color: #1f2937; margin-bottom: 1rem;">Technologies Used</h3>
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
            </div>
            
            <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" class="btn btn-primary">
                    <i class="fas fa-external-link-alt"></i> Live Demo
                </a>` : ''}
                ${project.githubUrl ? `<a href="${project.githubUrl}" target="_blank" class="btn btn-secondary">
                    <i class="fab fa-github"></i> Source Code
                </a>` : ''}
            </div>
        </div>
    `;

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Render tech stack
function renderTechStack() {
    mobileTech.innerHTML = techStack.mobile.map(tech => `
        <div class="tech-item">
            <i class="${tech.icon}"></i>
            <span>${tech.name}</span>
        </div>
    `).join('');

    frontendTech.innerHTML = techStack.frontend.map(tech => `
        <div class="tech-item">
            <i class="${tech.icon}"></i>
            <span>${tech.name}</span>
        </div>
    `).join('');

    backendTech.innerHTML = techStack.backend.map(tech => `
        <div class="tech-item">
            <i class="${tech.icon}"></i>
            <span>${tech.name}</span>
        </div>
    `).join('');

    toolsTech.innerHTML = techStack.tools.map(tech => `
        <div class="tech-item">
            <i class="${tech.icon}"></i>
            <span>${tech.name}</span>
        </div>
    `).join('');
}

// Render experience timeline
function renderExperience() {
    experienceTimeline.innerHTML = experience.map(exp => `
        <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <div class="timeline-date">${exp.date}</div>
                <h3 class="timeline-title">${exp.title}</h3>
                <div class="timeline-company">${exp.company}</div>
                <p class="timeline-description">${exp.description}</p>
            </div>
        </div>
    `).join('');
}

// Render blog posts
function renderBlog() {
    blogGrid.innerHTML = blogPosts.map(post => `
        <div class="blog-card" onclick="window.open('${post.url}', '_blank')">
            <div class="blog-image">
                <i class="${post.image}"></i>
            </div>
            <div class="blog-content">
                <span class="blog-category">${post.category}</span>
                <h3 class="blog-title">${post.title}</h3>
                <p class="blog-excerpt">${post.excerpt}</p>
                <div class="blog-meta">
                    <span class="blog-date">${new Date(post.date).toLocaleDateString()}</span>
                    <span class="blog-read-time">${post.readTime}</span>
                </div>
                <a href="${post.url}" target="_blank" class="blog-link">
                    Read More <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    `).join('');
}

// Mobile menu toggle
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

// Contact form handling
function handleContactForm(event) {
    event.preventDefault();

    const formData = new FormData(event.target);
    const name = formData.get('name') || event.target.querySelector('input[type="text"]').value;
    const email = formData.get('email') || event.target.querySelector('input[type="email"]').value;
    const message = formData.get('message') || event.target.querySelector('textarea').value;

    // In a real application, this would send the data to a server
    alert(`Thank you ${name}! Your message has been sent. I'll get back to you at ${email} soon.`);
    event.target.reset();
}

// Smooth scrolling for navigation links
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    toggleMobileMenu();
                }
            }
        });
    });
}

// Header scroll effect
window.addEventListener('scroll', function () {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function () {
    const animatedElements = document.querySelectorAll('.project-card, .blog-card, .tech-category, .timeline-item, .about-text, .contact-content');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
});