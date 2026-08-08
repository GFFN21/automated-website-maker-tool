document.addEventListener('DOMContentLoaded', () => {
    
    // --- DOM Elements ---
    const form = document.getElementById('builder-form');
    
    // Inputs
    const domainNameInput = document.getElementById('domainName');
    const businessNameInput = document.getElementById('businessName');
    const businessTypeInput = document.getElementById('businessType');
    const businessDescInput = document.getElementById('businessDesc');
    const desiredEmailInput = document.getElementById('desiredEmail');
    const actualEmailInput = document.getElementById('actualEmail');
    const phoneNumberInput = document.getElementById('phoneNumber');
    const photoListContainer = document.getElementById('photoListContainer');
    const btnAddPhoto = document.getElementById('btnAddPhoto');
    const photoItemTemplate = document.getElementById('photoItemTemplate');
    const galleryGrid = document.getElementById('galleryGrid');
    const featGalleryLink = document.getElementById('featGalleryLink');
    const featureCheckboxes = document.querySelectorAll('input[name="features"]');
    
    const axisSimplicity = document.getElementById('axisSimplicity');
    const axisOriginality = document.getElementById('axisOriginality');
    const axisElegance = document.getElementById('axisElegance');
    
    const valSimplicity = document.getElementById('valSimplicity');
    const valOriginality = document.getElementById('valOriginality');
    const valElegance = document.getElementById('valElegance');
    const pointsRemainingEl = document.getElementById('pointsRemaining');
    const pointsSummaryEl = document.querySelector('.points-summary');

    const customColorsContainer = document.getElementById('customColorsContainer');
    const customColorBg = document.getElementById('customColorBg');
    const customColorText = document.getElementById('customColorText');
    const customColorAccent = document.getElementById('customColorAccent');
    const customColorSecondary = document.getElementById('customColorSecondary');

    // Preview Elements
    const previewFrame = document.getElementById('previewFrame');
    const previewUrlBar = document.getElementById('previewUrlBar');
    const previewLogo = document.getElementById('previewLogo');
    const previewHeroTitle = document.getElementById('previewHeroTitle');
    const previewFooterName = document.getElementById('previewFooterName');
    const previewFooterContact = document.getElementById('previewFooterContact');
    const previewNav = document.getElementById('previewNav');
    const previewHero = document.getElementById('previewHero');
    
    const featMenuLink = document.getElementById('featMenuLink');
    const featResvLink = document.getElementById('featResvLink');
    const featMapBlock = document.getElementById('featMapBlock');
    const featContactBlock = document.getElementById('featContactBlock');
    const featQaBlock = document.getElementById('featQaBlock');
    const featPaymentBlock = document.getElementById('featPaymentBlock');

    const btnDownload = document.getElementById('btnDownload');
    const dynamicContentArea = document.getElementById('dynamicContentArea');

    const MAX_POINTS = 15;
    let photos = [];
    let photoIdCounter = 0;

    // --- Logic: Dynamic Content ---
    let dynamicContent = {
        homeHeroTitle: 'Welcome to Our Website',
        homeHeroSubtitle: 'We offer the best services for your needs.',
        homeCtaText: 'Get Started',
        aboutTitle: 'About Us',
        galleryTitle: 'Our Gallery',
        mapsTitle: 'Our Location',
        contactTitle: 'Contact Us',
        qaTitle: 'Frequently Asked Questions',
        paymentTitle: 'Checkout',
        menuTitle: 'Our Menu',
        reservationsTitle: 'Book a Table / Appointment'
    };

    function renderDynamicContentFields() {
        if (!dynamicContentArea) return;
        const features = Array.from(featureCheckboxes).filter(cb => cb.checked).map(cb => cb.value);
        let html = '';

        const makeInput = (id, label) => `
            <div class="input-group">
                <label for="${id}">${label}</label>
                <input type="text" id="${id}" data-content-key="${id}" value="${dynamicContent[id]}">
            </div>
        `;

        html += `<h4 style="margin-top: 10px; margin-bottom: 10px; color: var(--accent);">Home Page</h4>`;
        html += makeInput('homeHeroTitle', 'Hero Title');
        html += makeInput('homeHeroSubtitle', 'Hero Subtitle');
        html += makeInput('homeCtaText', 'CTA Button Text');

        html += `<h4 style="margin-top: 20px; margin-bottom: 10px; color: var(--accent);">About Page</h4>`;
        html += makeInput('aboutTitle', 'About Us Title');

        if (photos.length > 0) {
            html += `<h4 style="margin-top: 20px; margin-bottom: 10px; color: var(--accent);">Gallery Page</h4>`;
            html += makeInput('galleryTitle', 'Gallery Title');
        }

        if (features.includes('menus')) {
            html += `<h4 style="margin-top: 20px; margin-bottom: 10px; color: var(--accent);">Menu Page</h4>`;
            html += makeInput('menuTitle', 'Menu Title');
        }
        if (features.includes('maps')) {
            html += `<h4 style="margin-top: 20px; margin-bottom: 10px; color: var(--accent);">Maps Page</h4>`;
            html += makeInput('mapsTitle', 'Maps Title');
        }
        if (features.includes('reservations')) {
            html += `<h4 style="margin-top: 20px; margin-bottom: 10px; color: var(--accent);">Reservations Page</h4>`;
            html += makeInput('reservationsTitle', 'Reservations Title');
        }
        if (features.includes('contact')) {
            html += `<h4 style="margin-top: 20px; margin-bottom: 10px; color: var(--accent);">Contact Page</h4>`;
            html += makeInput('contactTitle', 'Contact Title');
        }
        if (features.includes('qa')) {
            html += `<h4 style="margin-top: 20px; margin-bottom: 10px; color: var(--accent);">Q&A Page</h4>`;
            html += makeInput('qaTitle', 'Q&A Title');
        }
        if (features.includes('payment')) {
            html += `<h4 style="margin-top: 20px; margin-bottom: 10px; color: var(--accent);">Payment Page</h4>`;
            html += makeInput('paymentTitle', 'Payment Title');
        }

        dynamicContentArea.innerHTML = html;

        dynamicContentArea.querySelectorAll('input[data-content-key]').forEach(input => {
            input.addEventListener('input', (e) => {
                const key = e.target.getAttribute('data-content-key');
                dynamicContent[key] = e.target.value;
                updatePreview();
            });
        });
    }

    featureCheckboxes.forEach(cb => cb.addEventListener('change', renderDynamicContentFields));

    // --- Logic: Point System ---
    function handlePointsChange(e) {
        const target = e.target;
        
        let currentTotal = 
            parseInt(axisSimplicity.value) + 
            parseInt(axisOriginality.value) + 
            parseInt(axisElegance.value);

        if (currentTotal > MAX_POINTS) {
            // Revert the change to the maximum allowed for this input
            const excess = currentTotal - MAX_POINTS;
            target.value = parseInt(target.value) - excess;
            currentTotal = MAX_POINTS;
            
            // Visual feedback
            pointsSummaryEl.classList.add('error');
            setTimeout(() => pointsSummaryEl.classList.remove('error'), 300);
        }

        // Update displays
        valSimplicity.textContent = axisSimplicity.value;
        valOriginality.textContent = axisOriginality.value;
        valElegance.textContent = axisElegance.value;
        pointsRemainingEl.textContent = MAX_POINTS - currentTotal;

        updatePreview();
    }

    axisSimplicity.addEventListener('input', handlePointsChange);
    axisOriginality.addEventListener('input', handlePointsChange);
    axisElegance.addEventListener('input', handlePointsChange);

    // --- State Management ---
    function getWebsiteState() {
        const features = Array.from(featureCheckboxes).filter(cb => cb.checked).map(cb => cb.value);
        const selectedTemplate = document.querySelector('input[name="template"]:checked').value;
        const selectedColor = document.querySelector('input[name="colorPalette"]:checked').value;
        const selectedFont = document.querySelector('input[name="fontFamily"]:checked').value;
        
        let themeColors = {};
        if (selectedColor === 'palette-custom') {
            themeColors = {
                bg: customColorBg.value,
                text: customColorText.value,
                accent: customColorAccent.value,
                secondary: customColorSecondary.value
            };
            customColorsContainer.classList.add('active');
        } else {
            customColorsContainer.classList.remove('active');
            if (selectedColor === 'palette-1') {
                themeColors = { bg: '#121212', text: '#f3f4f6', accent: '#3b82f6', secondary: '#1f2937' };
            } else if (selectedColor === 'palette-2') {
                themeColors = { bg: '#fff5f5', text: '#2d3748', accent: '#ff7e67', secondary: '#fed7d7' };
            } else if (selectedColor === 'palette-3') {
                themeColors = { bg: '#ffffff', text: '#0f172a', accent: '#10b981', secondary: '#f1f5f9' };
            } else if (selectedColor === 'palette-4') {
                themeColors = { bg: '#f5f3ff', text: '#4c1d95', accent: '#8b5cf6', secondary: '#ede9fe' };
            } else if (selectedColor === 'palette-5') {
                themeColors = { bg: '#ecfdf5', text: '#064e3b', accent: '#10b981', secondary: '#d1fae5' };
            } else if (selectedColor === 'palette-6') {
                themeColors = { bg: '#fffbeb', text: '#78350f', accent: '#f59e0b', secondary: '#fef3c7' };
            }
        }

        let fontStr = '"Inter", sans-serif';
        if (selectedFont === 'font-playfair') fontStr = '"Playfair Display", serif';
        if (selectedFont === 'font-outfit') fontStr = '"Outfit", sans-serif';

        const simplicity = parseInt(axisSimplicity.value);
        const elegance = parseInt(axisElegance.value);
        const originality = parseInt(axisOriginality.value);
        const radius = elegance > 5 ? (elegance * 2) + 'px' : (elegance) + 'px';
        const padding = 20 + (simplicity * 4) + 'px';

        return {
            global: {
                domain: domainNameInput.value || 'mybusiness.com',
                businessName: businessNameInput.value || 'Business Name',
                businessType: businessTypeInput.value || 'Category',
                businessDesc: businessDescInput.value || 'We offer the best services for your needs.',
                desiredEmail: desiredEmailInput.value,
                actualEmail: actualEmailInput.value,
                phoneNumber: phoneNumberInput.value,
            },
            features: features,
            theme: {
                template: selectedTemplate,
                colors: themeColors,
                font: fontStr,
                radius: radius,
                padding: padding,
                originality: originality
            },
            photos: photos,
            content: dynamicContent
        };
    }

    // --- Rendering Engine ---
    function renderToPreview(state) {
        // 1. Basic Info
        previewUrlBar.textContent = state.global.domain;
        previewLogo.textContent = state.global.businessName;
        previewHeroTitle.textContent = state.content.homeHeroTitle;
        previewFooterName.textContent = state.global.businessName;
        
        document.getElementById('aboutBizType').textContent = state.global.businessType;
        document.getElementById('aboutBizDesc').textContent = state.global.businessDesc;
        
        const heroSubtitle = previewHero.querySelector('#previewHeroSubtitle');
        if (heroSubtitle) {
            heroSubtitle.textContent = state.content.homeHeroSubtitle;
        }
        
        const ctaBtn = previewHero.querySelector('.preview-cta');
        if (ctaBtn) {
            ctaBtn.textContent = state.content.homeCtaText;
        }

        // Mock pages titles
        const safeSetTitle = (selector, text) => {
            const el = document.querySelector(selector);
            if (el) el.textContent = text;
        };
        safeSetTitle('#pageAbout h1', state.content.aboutTitle);
        safeSetTitle('#pageGallery h1', state.content.galleryTitle);
        safeSetTitle('#pageMenu h1', state.content.menuTitle);
        safeSetTitle('#pageReservations h1', state.content.reservationsTitle);
        safeSetTitle('#pageContact h1', state.content.contactTitle);
        safeSetTitle('#pageMaps h1', state.content.mapsTitle);
        safeSetTitle('#pageQa h1', state.content.qaTitle);
        safeSetTitle('#pagePayment h1', state.content.paymentTitle);
        
        let contactString = [];
        if (state.global.desiredEmail) contactString.push(state.global.desiredEmail);
        if (state.global.phoneNumber) contactString.push(state.global.phoneNumber);
        previewFooterContact.textContent = contactString.length > 0 ? `Contact: ${contactString.join(' | ')}` : 'Contact: none';

        // 2. Features
        featMenuLink.style.display = state.features.includes('menus') ? 'inline' : 'none';
        featResvLink.style.display = state.features.includes('reservations') ? 'inline' : 'none';
        featMapBlock.style.display = state.features.includes('maps') ? 'block' : 'none';
        featContactBlock.style.display = state.features.includes('contact') ? 'block' : 'none';
        featQaBlock.style.display = state.features.includes('qa') ? 'block' : 'none';
        featPaymentBlock.style.display = state.features.includes('payment') ? 'block' : 'none';

        // 3. Aesthetics
        previewFrame.className = 'preview-frame';
        previewFrame.classList.add(`tmpl-${state.theme.template}`);

        previewFrame.style.setProperty('--prev-bg', state.theme.colors.bg);
        previewFrame.style.setProperty('--prev-text', state.theme.colors.text);
        previewFrame.style.setProperty('--prev-accent', state.theme.colors.accent);
        previewFrame.style.setProperty('--prev-secondary', state.theme.colors.secondary);
        previewFrame.style.setProperty('--prev-font', state.theme.font);

        document.querySelectorAll('.preview-cta, .feature-block, .placeholder-box').forEach(el => {
            el.style.borderRadius = state.theme.radius;
        });

        previewHero.style.padding = `${state.theme.padding} 40px`;
        
        if (state.theme.originality > 7) {
            previewNav.style.borderBottom = `4px dashed var(--prev-accent)`;
        } else {
            previewNav.style.borderBottom = `1px solid rgba(0,0,0,0.1)`;
        }
    }

    function updatePreview() {
        const state = getWebsiteState();
        renderToPreview(state);
    }

    // --- Event Listeners for form inputs ---
    form.addEventListener('input', updatePreview);
    renderDynamicContentFields();
    handlePointsChange({ target: axisSimplicity }); // init points and preview

    // --- Export Logic ---
    function generateHTML(state, pageId) {
        let navLinks = `
            <a href="index.html">Home</a>
            <a href="about.html">About</a>
            ${state.photos.length > 0 ? '<a href="gallery.html">Gallery</a>' : ''}
            ${state.features.includes('menus') ? '<a href="menu.html">Menu</a>' : ''}
            ${state.features.includes('reservations') ? '<a href="reservations.html">Reservations</a>' : ''}
        `;

        let contactStr = [];
        if (state.global.desiredEmail) contactStr.push(state.global.desiredEmail);
        if (state.global.phoneNumber) contactStr.push(state.global.phoneNumber);
        let contactText = contactStr.length > 0 ? `Contact: ${contactStr.join(' | ')}` : 'Contact: none';

        let pageContent = '';
        if (pageId === 'home') {
            let featuresHTML = '';
            if (state.features.includes('maps')) featuresHTML += `<div class="feature-block"><a href="maps.html" style="text-decoration:none; color:inherit;"><h3>Find Us</h3><div class="placeholder-box">Google Maps Integration</div></a></div>`;
            if (state.features.includes('contact')) featuresHTML += `<div class="feature-block"><a href="contact.html" style="text-decoration:none; color:inherit;"><h3>Contact Us</h3><div class="placeholder-box">Contact Form Integration</div></a></div>`;
            if (state.features.includes('qa')) featuresHTML += `<div class="feature-block"><a href="qa.html" style="text-decoration:none; color:inherit;"><h3>F.A.Q.</h3><div class="placeholder-box">Q&A Integration</div></a></div>`;
            if (state.features.includes('payment')) featuresHTML += `<div class="feature-block"><a href="payment.html" style="text-decoration:none; color:inherit;"><h3>Pricing</h3><div class="placeholder-box">Payment Gateway Integration</div></a></div>`;

            let heroBgStyle = '';
            let heroBgClass = '';
            if (state.photos.length > 0 && state.photos[0].previewUrl) {
                heroBgStyle = `style="background-image: url('${state.photos[0].previewUrl}');"`;
                heroBgClass = 'has-bg';
            }

            pageContent = `
            <section class="preview-hero ${heroBgClass}" ${heroBgStyle}>
                <div class="hero-content">
                    <h1>${state.content.homeHeroTitle}</h1>
                    <p>${state.content.homeHeroSubtitle}</p>
                    <button class="preview-cta">${state.content.homeCtaText}</button>
                </div>
            </section>
            
            <section class="preview-features-area">
                ${featuresHTML}
            </section>`;
        } else if (pageId === 'about') {
            pageContent = `
            <div style="padding: 40px;">
                <h1 style="font-size: 2.5rem; margin-bottom: 20px;">${state.content.aboutTitle}</h1>
                <h3 style="color: var(--prev-accent); margin-bottom: 20px;">${state.global.businessType}</h3>
                <p style="font-size: 1.1rem; line-height: 1.6; opacity: 0.8; max-width: 600px;">${state.global.businessDesc}</p>
            </div>`;
        } else if (pageId === 'gallery') {
            pageContent = `
            <div style="padding: 40px;">
                <h1 style="font-size: 2.5rem; margin-bottom: 30px; text-align: center;">${state.content.galleryTitle}</h1>
                <div class="gallery-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px;">
                    ${state.photos.map(p => `
                    <div class="gallery-item" style="background: rgba(0,0,0,0.03); border-radius: 8px; overflow: hidden;">
                        <div class="gallery-img" style="background-image: url('${p.previewUrl}'); width: 100%; height: 150px; background-size: cover; background-position: center;"></div>
                        <div class="gallery-desc" style="padding: 10px; font-size: 0.9rem; opacity: 0.8;">${p.description}</div>
                    </div>`).join('')}
                </div>
            </div>`;
        } else if (pageId === 'maps') {
            pageContent = `<div style="padding: 40px; text-align: center;"><h1 style="font-size: 2.5rem; margin-bottom: 30px;">${state.content.mapsTitle}</h1><div class="placeholder-box" style="height: 400px; margin: 0 auto;">Interactive Map Mockup</div></div>`;
        } else if (pageId === 'contact') {
            pageContent = `<div style="padding: 40px; text-align: center;"><h1 style="font-size: 2.5rem; margin-bottom: 30px;">${state.content.contactTitle}</h1><div class="placeholder-box" style="height: 300px; max-width: 500px; margin: 0 auto;">Contact Form Mockup</div></div>`;
        } else if (pageId === 'qa') {
            pageContent = `<div style="padding: 40px;"><h1 style="font-size: 2.5rem; margin-bottom: 30px; text-align: center;">${state.content.qaTitle}</h1><div style="max-width: 600px; margin: 0 auto;"><div style="margin-bottom: 20px; border-bottom: 1px solid rgba(0,0,0,0.1); padding-bottom: 10px;"><h3 style="margin-bottom: 10px;">Question 1?</h3><p style="opacity: 0.7;">Answer goes here...</p></div></div></div>`;
        } else if (pageId === 'payment') {
            pageContent = `<div style="padding: 40px; text-align: center;"><h1 style="font-size: 2.5rem; margin-bottom: 30px;">${state.content.paymentTitle}</h1><div class="placeholder-box" style="height: 300px; max-width: 500px; margin: 0 auto;">Payment Gateway Mockup</div></div>`;
        } else if (pageId === 'menu') {
            pageContent = `<div style="padding: 40px;"><h1 style="font-size: 2.5rem; margin-bottom: 30px; text-align: center;">${state.content.menuTitle}</h1><div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;"><div class="feature-block"><h3>Item 1</h3><p>$10.00</p></div><div class="feature-block"><h3>Item 2</h3><p>$12.50</p></div></div></div>`;
        } else if (pageId === 'reservations') {
            pageContent = `<div style="padding: 40px; text-align: center;"><h1 style="font-size: 2.5rem; margin-bottom: 30px;">${state.content.reservationsTitle}</h1><div class="placeholder-box" style="height: 300px; max-width: 500px; margin: 0 auto;">Reservation Widget Mockup</div></div>`;
        }

        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${state.global.businessName}</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Outfit:wght@300;400;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="styles.css">
    <style>
        :root {
            --prev-bg: ${state.theme.colors.bg};
            --prev-text: ${state.theme.colors.text};
            --prev-accent: ${state.theme.colors.accent};
            --prev-secondary: ${state.theme.colors.secondary};
            --prev-font: ${state.theme.font};
        }
        body {
            background-color: var(--prev-bg);
            color: var(--prev-text);
            font-family: var(--prev-font);
            margin: 0;
            padding: 0;
            height: 100vh;
            overflow-y: auto;
        }
        a { color: var(--prev-accent); text-decoration: none; }
        a:hover { text-decoration: underline; }
        .preview-nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 40px;
            border-bottom: ${state.theme.originality > 7 ? '4px dashed var(--prev-accent)' : '1px solid rgba(0,0,0,0.1)'};
        }
        .preview-nav .logo { font-size: 1.5rem; font-weight: 700; }
        .preview-nav .links a { margin-left: 20px; text-decoration: none; color: var(--prev-text); opacity: 0.8; font-size: 0.9rem; }
        .preview-nav .links a:hover { opacity: 1; }
        
        .preview-hero { padding: ${state.theme.padding} 40px; text-align: center; background-size: cover; background-position: center; position: relative; }
        .preview-hero .hero-content { position: relative; z-index: 2; padding: 40px; border-radius: 12px; }
        .preview-hero.has-bg .hero-content { background: rgba(0,0,0,0.5); color: #fff; display: inline-block; }
        .preview-hero h1 { font-size: 3rem; margin-bottom: 15px; }
        .preview-hero p { font-size: 1.2rem; opacity: 0.8; margin-bottom: 30px; max-width: 600px; margin-left: auto; margin-right: auto; }
        
        .preview-cta { padding: 12px 30px; background-color: var(--prev-accent); color: #fff; border: none; font-size: 1rem; font-weight: 600; cursor: pointer; border-radius: ${state.theme.radius}; }
        
        .preview-features-area { padding: 40px; display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px; }
        .feature-block { padding: 20px; background: var(--prev-secondary); border: 1px solid rgba(0,0,0,0.05); border-radius: ${state.theme.radius}; transition: transform 0.2s; }
        .feature-block:hover { transform: translateY(-3px); }
        .feature-block h3 { margin-bottom: 15px; font-size: 1.2rem; }
        .placeholder-box { height: 150px; background: rgba(0,0,0,0.05); display: flex; align-items: center; justify-content: center; color: var(--prev-text); opacity: 0.6; border: 1px dashed rgba(0,0,0,0.2); border-radius: ${state.theme.radius}; }
        
        .preview-footer { padding: 40px; text-align: center; border-top: 1px solid rgba(0,0,0,0.1); margin-top: 40px; font-size: 0.875rem; opacity: 0.7; }

        /* Template Specifics */
        body.tmpl-template-1 .preview-hero { text-align: left; }
        body.tmpl-template-1 .preview-hero p { margin-left: 0; }
        body.tmpl-template-2 .preview-nav { flex-direction: column; gap: 20px; }
        body.tmpl-template-2 .preview-hero { padding: 100px 40px; }
        body.tmpl-template-2 .preview-hero h1 { font-size: 4rem; }
        body.tmpl-template-2 .preview-features-area { grid-template-columns: 1fr; }
        body.tmpl-template-3 .preview-hero { display: flex; flex-direction: column; align-items: flex-start; text-align: left; background: rgba(0,0,0,0.02); margin: 20px; border-radius: 16px; }
        body.tmpl-template-4 .preview-nav { border-bottom: none; }
        body.tmpl-template-4 .preview-hero { padding: 150px 20px; }
        body.tmpl-template-4 .feature-block { background: transparent; border: none; border-top: 2px solid var(--prev-text); border-radius: 0; }
    </style>
</head>
<body class="tmpl-${state.theme.template}">
    <nav class="preview-nav">
        <div class="logo">${state.global.businessName}</div>
        <div class="links">
            ${navLinks}
        </div>
    </nav>
    
    <div id="previewBody">
        ${pageContent}
    </div>

    <footer class="preview-footer">
        <p>&copy; 2026 <span>${state.global.businessName}</span>. All Rights Reserved.</p>
        <p>${contactText}</p>
    </footer>
</body>
</html>`;
    }

    if (btnDownload) {
        btnDownload.addEventListener('click', () => {
            const state = getWebsiteState();
            const zip = new JSZip();
            
            // Generate pages
            const pagesToGenerate = ['home', 'about'];
            if (state.photos.length > 0) pagesToGenerate.push('gallery');
            state.features.forEach(f => {
                if (f === 'menus') pagesToGenerate.push('menu');
                else if (f === 'reservations') pagesToGenerate.push('reservations');
                else pagesToGenerate.push(f); // maps, contact, qa, payment
            });

            pagesToGenerate.forEach(page => {
                const html = generateHTML(state, page);
                const filename = page === 'home' ? 'index.html' : `${page}.html`;
                zip.file(filename, html);
            });
            
            zip.file("styles.css", "/* Styles are embedded in the HTML files for this export */\n");

            // Add JSON export
            zip.file("data.json", JSON.stringify(state, null, 2));

            zip.generateAsync({type:"blob"}).then(function(content) {
                const url = URL.createObjectURL(content);
                const a = document.createElement("a");
                a.href = url;
                a.download = `${state.global.businessName.replace(/\\s+/g, '_') || 'my_website'}.zip`;
                a.click();
                URL.revokeObjectURL(url);
            });
        });
    }

    // --- Logic: Mock Routing for Preview ---
    const allPages = document.querySelectorAll('.mock-page');
    function showPage(pageId) {
        const pageEl = document.getElementById(pageId);
        if (!pageEl) return;
        allPages.forEach(p => p.style.display = 'none');
        pageEl.style.display = 'block';
    }

    document.querySelectorAll('#previewLinks a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const text = e.target.textContent.toLowerCase();
            if (text === 'home') showPage('pageHome');
            if (text === 'about') showPage('pageAbout');
            if (text === 'gallery') showPage('pageGallery');
            if (text === 'menu') showPage('pageMenu');
            if (text === 'reservations') showPage('pageReservations');
        });
    });

    featMapBlock.addEventListener('click', () => showPage('pageMaps'));
    featContactBlock.addEventListener('click', () => showPage('pageContact'));
    featQaBlock.addEventListener('click', () => showPage('pageQa'));
    featPaymentBlock.addEventListener('click', () => showPage('pagePayment'));
    
    if (featGalleryLink) {
        featGalleryLink.addEventListener('click', (e) => {
            e.preventDefault();
            showPage('pageGallery');
        });
    }
    
    // --- Logic: Photo Manager ---
    function renderGalleryPreview() {
        if (photos.length === 0) {
            galleryGrid.innerHTML = '<p style="opacity:0.5; text-align:center; width:100%; grid-column: 1 / -1;">No photos added yet.</p>';
            previewHero.style.backgroundImage = 'none';
            previewHero.classList.remove('has-bg');
            updatePreview(); // Re-render state to ensure export matches
            return;
        }

        galleryGrid.innerHTML = '';
        photos.forEach((photo, index) => {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            
            const img = document.createElement('div');
            img.className = 'gallery-img';
            img.style.backgroundImage = `url(${photo.previewUrl || ''})`;
            
            const desc = document.createElement('div');
            desc.className = 'gallery-desc';
            desc.textContent = photo.description || 'No description provided.';
            
            item.appendChild(img);
            item.appendChild(desc);
            galleryGrid.appendChild(item);

            if (index === 0 && photo.previewUrl) {
                previewHero.style.backgroundImage = `url(${photo.previewUrl})`;
                previewHero.classList.add('has-bg');
            }
        });
        
        updatePreview(); // Re-render state
    }

    function addPhotoItem() {
        const id = photoIdCounter++;
        const wasEmpty = photos.length === 0;
        const photoObj = { id, sourceMode: 'file', file: null, url: '', previewUrl: '', description: '' };
        photos.push(photoObj);
        
        if (wasEmpty) renderDynamicContentFields();

        const clone = photoItemTemplate.content.cloneNode(true);
        const card = clone.querySelector('.photo-item-card');
        
        const btnRemove = card.querySelector('.btn-remove');
        const radios = card.querySelectorAll('input[type="radio"]');
        const inputFile = card.querySelector('.photo-file');
        const inputUrl = card.querySelector('.photo-url');
        const inputDesc = card.querySelector('.photo-desc');

        radios.forEach(r => r.name = `sourceType_${id}`);

        radios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                photoObj.sourceMode = e.target.value;
                if (photoObj.sourceMode === 'file') {
                    inputFile.style.display = 'block';
                    inputUrl.style.display = 'none';
                    if (photoObj.file) {
                        const reader = new FileReader();
                        reader.onload = (event) => {
                            photoObj.previewUrl = event.target.result;
                            renderGalleryPreview();
                        };
                        reader.readAsDataURL(photoObj.file);
                    } else {
                        photoObj.previewUrl = '';
                        renderGalleryPreview();
                    }
                } else {
                    inputFile.style.display = 'none';
                    inputUrl.style.display = 'block';
                    photoObj.previewUrl = photoObj.url;
                    renderGalleryPreview();
                }
            });
        });

        inputFile.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    photoObj.file = file;
                    photoObj.previewUrl = event.target.result;
                    renderGalleryPreview();
                };
                reader.readAsDataURL(file);
            }
        });

        inputUrl.addEventListener('input', (e) => {
            photoObj.url = e.target.value;
            if (photoObj.sourceMode === 'url') {
                photoObj.previewUrl = photoObj.url;
                renderGalleryPreview();
            }
        });

        inputDesc.addEventListener('input', (e) => {
            photoObj.description = e.target.value;
            renderGalleryPreview();
        });

        btnRemove.addEventListener('click', () => {
            photos = photos.filter(p => p.id !== id);
            card.remove();
            if (photos.length === 0) renderDynamicContentFields();
            renderGalleryPreview();
        });

        photoListContainer.appendChild(card);
        renderGalleryPreview();
    }

    btnAddPhoto.addEventListener('click', addPhotoItem);

});
