const translations = {
    en: {
        "page.title": "Portfolio Website",
        "nav.logo": "Franklin Gallardo",
        "nav.about": "About",
        "nav.experience": "Experience",
        "nav.projects": "Projects",
        "nav.contact": "Contact",
        

        "about.imgAlt": "Franklin Gallardo",
        "about.greeting": "Hi, I'm",
        "about.name": "Franklin Gallardo",
        "about.role": "Backend Developer & Automations",
        "about.download": "Download CV",
        "about.contact": "Contact",

        "exp.title": "Experience",
        "exp.backend.title": "Backend Development",
        "exp.backend.time": "1 Year",
        "exp.backend.desc": "Building Python web apps (Flask, Flask-SQLAlchemy) with SQLite/MySQL, stateless in-memory processing, and offline-first tools using openpyxl and ReportLab.",
        "exp.auto.title": "Automations",
        "exp.auto.time": "6 months",
        "exp.auto.desc": "Automating Excel bulk data imports, data processing, report generation, and analytical pipelines with Python and pandas.",
        "exp.it.title": "IT & Tech Support",
        "exp.it.time": "3 Years",
        "exp.it.desc": "On-site and remote technical support (including Help Desk and Geek Squad workflows), hardware/OS triage, network connectivity, and server tasks.",
        "exp.cs.title": "Customer Service & Sales",
        "exp.cs.time": "6 Years",
        "exp.cs.desc": "Bilingual customer support, data-driven sales, CRM pipeline tracking, and operations coordination (scheduling, Housecall Pro dispatch, and payroll support).",

        "projects.title": "Recent Projects",
        "projects.repo": "Github Repo",
        "projects.p1.imgAlt": "Project preview",
        "projects.p1.title": "Student & Guardian Manager (WIP)",
        "projects.p1.desc": "Offline-first Flask & SQLite app with pandas .xlsx bulk student imports, grade/section grouping, and guardian linking by ID.",
        "projects.p2.imgAlt": "Project preview",
        "projects.p2.title": "Rolls Star Bakery Storefront (WIP)",
        "projects.p2.desc": "Venezuelan bakery web storefront with live search/category filters, BCV rate conversion, add-ons, and a 3-step Pago Móvil checkout drawer.",
        "projects.p3.imgAlt": "Project preview",
        "projects.p3.title": "Stateless Credit Report Comparator",
        "projects.p3.desc": "Privacy-first Flask app using pdfplumber and ReportLab to compare credit report PDFs in memory with zero PII storage and export an executive summary.",

        "contact.title": "Contact Me",
        "contact.placeholder": "Example@email.com",
        "contact.submit": "Submit",

        "contact.messagePlaceholder": "Write your message...",
        "contact.sending": "Sending...",
        "contact.success": "Message sent! Thanks for reaching out.",
        "contact.error": "Could not send right now. Please try again.",
        "contact.invalidEmail": "Please enter a valid email address.",

        "footer.about": "About",
        "footer.experience": "Experience",
        "footer.projects": "Projects",
        "footer.contact": "Contact",
        "footer.copyright": "© All Rights Reserved | Franklin Gallardo"
    },
    es: {
        "page.title": "Portafolio Web",
        "nav.logo": "Franklin Gallardo",
        "nav.about": "Sobre mí",
        "nav.experience": "Experiencia",
        "nav.projects": "Proyectos",
        "nav.contact": "Contacto",
        "nav.github": "Ver Github",

        "about.imgAlt": "Franklin Gallardo",
        "about.greeting": "Hola, soy",
        "about.name": "Franklin Gallardo",
        "about.role": "Desarrollador Backend y Automatizaciones",
        "about.download": "Descargar CV",
        "about.contact": "Contacto",

        "exp.title": "Experiencia",
        "exp.backend.title": "Desarrollo Backend",
        "exp.backend.time": "1 Año",
        "exp.backend.desc": "Desarrollo de apps web en Python (Flask, Flask-SQLAlchemy) con SQLite/MySQL, flujos stateless en memoria y herramientas offline-first con openpyxl y ReportLab.",
        "exp.auto.title": "Automatizaciones",
        "exp.auto.time": "6 meses",
        "exp.auto.desc": "Automatización de carga masiva en Excel, procesamiento de datos, generación de reportes y flujos analíticos con Python y pandas.",
        "exp.it.title": "Soporte IT y Técnico",
        "exp.it.time": "3 Años",
        "exp.it.desc": "Soporte técnico on-site y remoto (incluyendo flujos de Help Desk y Geek Squad), diagnóstico de hardware/SO, conectividad de red y tareas de servidor.",
        "exp.cs.title": "Atención al Cliente y Ventas",
        "exp.cs.time": "6 Años",
        "exp.cs.desc": "Atención bilingüe, ventas orientadas a datos, seguimiento en CRM y coordinación operativa (agenda, despacho con Housecall Pro y apoyo en nómina).",

        "projects.title": "Proyectos Recientes",
        "projects.repo": "Repo en Github",
        "projects.p1.imgAlt": "Vista previa del proyecto",
        "projects.p1.title": "Gestor Estudiantil y Representantes (En progreso)",
        "projects.p1.desc": "App offline-first en Flask y SQLite con carga masiva de estudiantes en .xlsx vía pandas, agrupación por año/sección y vinculación de representantes.",
        "projects.p2.imgAlt": "Diagrama Visual",
        "projects.p2.title": "Tienda Web Rolls Star (En progreso)",
        "projects.p2.desc": "Catálogo web de panadería y pastelería con filtros y búsqueda, conversión a tasa BCV, extras y carrito en 3 pasos con Pago Móvil.",
        "projects.p3.imgAlt": "Vista previa del proyecto",
        "projects.p3.title": "Comparador Stateless de Reportes de Crédito",
        "projects.p3.desc": "App en Flask enfocada en privacidad que compara reportes de crédito en PDF en memoria (pdfplumber y ReportLab) sin almacenar datos y exporta un resumen PDF.",

        "contact.title": "Contáctame",
        "contact.placeholder": "ejemplo@correo.com",
        "contact.submit": "Enviar",

        "contact.messagePlaceholder": "Escribe tu mensaje...",
        "contact.sending": "Enviando...",
        "contact.success": "¡Mensaje enviado! Gracias por escribir.",
        "contact.error": "No se pudo enviar en este momento. Inténtalo de nuevo.",
        "contact.invalidEmail": "Por favor ingresa un correo electrónico válido.",

        "footer.about": "Sobre mí",
        "footer.experience": "Experiencia",
        "footer.projects": "Proyectos",
        "footer.contact": "Contacto",
        "footer.copyright": "© Todos los derechos reservados | Franklin Gallardo"
    }
};

// Mobile hamburger menu
const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');

if (menuIcon && navLinks) {
    menuIcon.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// Language switcher (EN / ES)
const langToggle = document.querySelector('#lang-toggle');
const langOptions = document.querySelectorAll('.lang-option');

let currentLang = localStorage.getItem('portfolio_lang') || 'en';

function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) {
            el.textContent = dict[key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key] !== undefined) {
            el.placeholder = dict[key];
        }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
        const key = el.getAttribute('data-i18n-alt');
        if (dict[key] !== undefined) {
            el.alt = dict[key];
        }
    });

    if (langToggle) {
        langToggle.classList.toggle('is-es', lang === 'es');
    }

    langOptions.forEach((opt) => {
        opt.classList.toggle('active', opt.dataset.lang === lang);
    });

    localStorage.setItem('portfolio_lang', lang);
}

applyLanguage(currentLang);

if (langToggle) {
    let touchStartX = 0;
    let swiped = false;

    langToggle.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].clientX;
        swiped = false;
    }, { passive: true });

    langToggle.addEventListener('touchend', (e) => {
        const deltaX = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 20) {
            swiped = true;
            currentLang = deltaX > 0 ? 'es' : 'en';
            applyLanguage(currentLang);
        }
    });

    langToggle.addEventListener('click', (e) => {
        e.preventDefault();
        if (swiped) {
            swiped = false;
            return;
        }
        currentLang = currentLang === 'en' ? 'es' : 'en';
        applyLanguage(currentLang);
    });
}

const lightbox = document.querySelector('#img-lightbox');
const lightboxImg = document.querySelector('#lightbox-img');
const lightboxClose = document.querySelector('#lightbox-close');

function openLightbox(imgEl) {
    if (!lightbox || !lightboxImg || !imgEl.getAttribute('src')) return;
    lightboxImg.src = imgEl.src;
    lightboxImg.alt = imgEl.alt || 'Project preview';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
}

document.querySelectorAll('.project-card img').forEach((img) => {
    img.addEventListener('click', () => openLightbox(img));
});

if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox?.classList.contains('is-open')) {
        closeLightbox();
    }
});

const contactForm = document.querySelector('#contact-form');
const contactEmail = document.querySelector('#contact-email');
const contactMessage = document.querySelector('#contact-message');
const contactSubmitBtn = document.querySelector('#contact-submit-btn');
const contactStatus = document.querySelector('#contact-status');


const FORM_ENDPOINT = 'https://formspree.io/f/mqpbqlez';

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const dict = translations[currentLang] || translations.en;

        const emailVal = contactEmail.value.trim();
        const messageVal = contactMessage.value.trim();

        if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
            contactStatus.textContent = dict['contact.invalidEmail'];
            contactStatus.className = 'contact-status is-error';
            return;
        }

        contactSubmitBtn.disabled = true;
        contactSubmitBtn.textContent = dict['contact.sending'];
        contactStatus.textContent = '';
        contactStatus.className = 'contact-status';

        try {
            const response = await fetch(FORM_ENDPOINT, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    email: emailVal,
                    message: messageVal
                })
            });

            if (response.ok) {
                contactStatus.textContent = dict['contact.success'];
                contactStatus.className = 'contact-status is-success';
                contactForm.reset();
            } else {
                throw new Error('Submission failed');
            }
        } catch (err) {
            contactStatus.textContent = dict['contact.error'];
            contactStatus.className = 'contact-status is-error';
        } finally {
            contactSubmitBtn.disabled = false;
            contactSubmitBtn.textContent = dict['contact.submit'];
        }
    });
}