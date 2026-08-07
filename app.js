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
    const templateRadios = document.querySelectorAll('input[name="template"]');
    const colorRadios = document.querySelectorAll('input[name="colorPalette"]');
    const fontRadios = document.querySelectorAll('input[name="fontFamily"]');
    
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

    const MAX_POINTS = 15;
    let prevPoints = {
        simplicity: parseInt(axisSimplicity.value),
        originality: parseInt(axisOriginality.value),
        elegance: parseInt(axisElegance.value)
    };

    let photos = [];
    let photoIdCounter = 0;

    // --- Logic: Point System ---
    function handlePointsChange(e) {
        const target = e.target;
        const id = target.id.replace('axis', '').toLowerCase(); // simplicity, originality, elegance
        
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

        // Update previous state
        prevPoints.simplicity = parseInt(axisSimplicity.value);
        prevPoints.originality = parseInt(axisOriginality.value);
        prevPoints.elegance = parseInt(axisElegance.value);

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

    // Initial point calc
    handlePointsChange({ target: axisSimplicity });

    // --- Logic: Preview Updater ---
    function updatePreview() {
        // 1. Basic Info
        previewUrlBar.textContent = domainNameInput.value || 'mybusiness.com';
        
        const bizName = businessNameInput.value || 'Business Name';
        const bizType = businessTypeInput.value || 'Category';
        
        previewLogo.textContent = bizName;
        previewHeroTitle.textContent = `Welcome to ${bizName}`;
        previewFooterName.textContent = bizName;
        
        document.getElementById('aboutBizType').textContent = bizType;
        document.getElementById('aboutBizDesc').textContent = businessDescInput.value || 'We offer the best services for your needs.';
        
        const heroSubtitle = previewHero.querySelector('#previewHeroSubtitle');
        if (heroSubtitle) {
            heroSubtitle.textContent = businessDescInput.value || 'We offer the best services for your needs.';
        }
        
        let contactString = [];
        if (desiredEmailInput.value) contactString.push(desiredEmailInput.value);
        if (phoneNumberInput.value) contactString.push(phoneNumberInput.value);
        previewFooterContact.textContent = contactString.length > 0 ? `Contact: ${contactString.join(' | ')}` : 'Contact: none';

        // 2. Features
        const features = Array.from(featureCheckboxes).filter(cb => cb.checked).map(cb => cb.value);
        featMenuLink.style.display = features.includes('menus') ? 'inline' : 'none';
        featResvLink.style.display = features.includes('reservations') ? 'inline' : 'none';
        featMapBlock.style.display = features.includes('maps') ? 'block' : 'none';
        featContactBlock.style.display = features.includes('contact') ? 'block' : 'none';
        featQaBlock.style.display = features.includes('qa') ? 'block' : 'none';
        featPaymentBlock.style.display = features.includes('payment') ? 'block' : 'none';

        // 3. Aesthetics: Templates
        const selectedTemplate = document.querySelector('input[name="template"]:checked').value;
        previewFrame.className = 'preview-frame'; // reset
        previewFrame.classList.add(`tmpl-${selectedTemplate}`);

        // 3. Aesthetics: Colors
        const selectedColor = document.querySelector('input[name="colorPalette"]:checked').value;
        
        if (selectedColor === 'palette-custom') {
            customColorsContainer.classList.add('active');
            previewFrame.style.setProperty('--prev-bg', customColorBg.value);
            previewFrame.style.setProperty('--prev-text', customColorText.value);
            previewFrame.style.setProperty('--prev-accent', customColorAccent.value);
            previewFrame.style.setProperty('--prev-secondary', customColorSecondary.value);
        } else {
            customColorsContainer.classList.remove('active');
            // Default to a secondary color based on bg if not custom
            previewFrame.style.setProperty('--prev-secondary', 'rgba(0,0,0,0.03)');

            if (selectedColor === 'palette-1') {
                previewFrame.style.setProperty('--prev-bg', '#121212');
                previewFrame.style.setProperty('--prev-text', '#f3f4f6');
                previewFrame.style.setProperty('--prev-accent', '#3b82f6');
                previewFrame.style.setProperty('--prev-secondary', '#1f2937');
            } else if (selectedColor === 'palette-2') {
                previewFrame.style.setProperty('--prev-bg', '#fff5f5');
                previewFrame.style.setProperty('--prev-text', '#2d3748');
                previewFrame.style.setProperty('--prev-accent', '#ff7e67');
                previewFrame.style.setProperty('--prev-secondary', '#fed7d7');
            } else if (selectedColor === 'palette-3') {
                previewFrame.style.setProperty('--prev-bg', '#ffffff');
                previewFrame.style.setProperty('--prev-text', '#0f172a');
                previewFrame.style.setProperty('--prev-accent', '#10b981');
                previewFrame.style.setProperty('--prev-secondary', '#f1f5f9');
            } else if (selectedColor === 'palette-4') {
                previewFrame.style.setProperty('--prev-bg', '#f5f3ff');
                previewFrame.style.setProperty('--prev-text', '#4c1d95');
                previewFrame.style.setProperty('--prev-accent', '#8b5cf6');
                previewFrame.style.setProperty('--prev-secondary', '#ede9fe');
            } else if (selectedColor === 'palette-5') {
                previewFrame.style.setProperty('--prev-bg', '#ecfdf5');
                previewFrame.style.setProperty('--prev-text', '#064e3b');
                previewFrame.style.setProperty('--prev-accent', '#10b981');
                previewFrame.style.setProperty('--prev-secondary', '#d1fae5');
            } else if (selectedColor === 'palette-6') {
                previewFrame.style.setProperty('--prev-bg', '#fffbeb');
                previewFrame.style.setProperty('--prev-text', '#78350f');
                previewFrame.style.setProperty('--prev-accent', '#f59e0b');
                previewFrame.style.setProperty('--prev-secondary', '#fef3c7');
            }
        }

        // 3. Aesthetics: Fonts
        const selectedFont = document.querySelector('input[name="fontFamily"]:checked').value;
        if (selectedFont === 'font-inter') {
            previewFrame.style.setProperty('--prev-font', '"Inter", sans-serif');
        } else if (selectedFont === 'font-playfair') {
            previewFrame.style.setProperty('--prev-font', '"Playfair Display", serif');
        } else if (selectedFont === 'font-outfit') {
            previewFrame.style.setProperty('--prev-font', '"Outfit", sans-serif');
        }

        // 3. Aesthetics: Point System Influences
        const simplicity = parseInt(axisSimplicity.value);
        const elegance = parseInt(axisElegance.value);
        const originality = parseInt(axisOriginality.value);

        // Elegance -> Border radius (higher = softer/rounder)
        const radius = elegance > 5 ? (elegance * 2) + 'px' : (elegance) + 'px';
        document.querySelectorAll('.preview-cta, .feature-block, .placeholder-box').forEach(el => {
            el.style.borderRadius = radius;
        });

        // Simplicity -> Spacing (higher = more whitespace)
        const padding = 20 + (simplicity * 4) + 'px';
        previewHero.style.padding = `${padding} 40px`;
        
        // Originality -> Asymmetry or slight tilts (higher = more eccentric)
        if (originality > 7) {
            previewNav.style.borderBottom = `4px dashed var(--prev-accent)`;
        } else {
            previewNav.style.borderBottom = `1px solid rgba(0,0,0,0.1)`;
        }
    }

    // --- Event Listeners for all inputs ---
    form.addEventListener('input', updatePreview);
    
    // Initial update
    updatePreview();

    // --- Logic: Mock Routing ---
    const allPages = document.querySelectorAll('.mock-page');
    let currentPageId = 'pageHome';

    function showPage(pageId) {
        const pageEl = document.getElementById(pageId);
        if (!pageEl) return;
        
        allPages.forEach(p => p.style.display = 'none');
        pageEl.style.display = 'block';
        currentPageId = pageId;
    }

    // Nav links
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

    // Feature Blocks on Home page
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

            // Make the first photo the hero background
            if (index === 0 && photo.previewUrl) {
                previewHero.style.backgroundImage = `url(${photo.previewUrl})`;
                previewHero.classList.add('has-bg');
            }
        });
    }

    function addPhotoItem() {
        const id = photoIdCounter++;
        const photoObj = { id, sourceMode: 'file', file: null, url: '', previewUrl: '', description: '' };
        photos.push(photoObj);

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
            renderGalleryPreview();
        });

        photoListContainer.appendChild(card);
        renderGalleryPreview();
    }

    btnAddPhoto.addEventListener('click', addPhotoItem);

});
