// ==========================================================================
// VORTEX MOTORS ATELIER — INTERACTIVE SCRIPTS & MOBILE OPTIMIZATIONS
// ==========================================================================

// 1. Mobile Menu / Drawer Controller
const mobileNav = document.getElementById('mobileNav');
const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn i');

function toggleMobileMenu() {
    const isActive = mobileNav.classList.contains('active');
    
    if (isActive) {
        mobileNav.classList.remove('active');
        if (mobileNavBackdrop) mobileNavBackdrop.classList.remove('active');
        document.body.style.overflow = '';
        if (mobileMenuBtn) {
            mobileMenuBtn.classList.remove('fa-xmark');
            mobileMenuBtn.classList.add('fa-bars-staggered');
        }
    } else {
        mobileNav.classList.add('active');
        if (mobileNavBackdrop) mobileNavBackdrop.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scroll on mobile
        if (mobileMenuBtn) {
            mobileMenuBtn.classList.remove('fa-bars-staggered');
            mobileMenuBtn.classList.add('fa-xmark');
        }
    }
}

// 2. Header Scroll Effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (!header) return;
    if (window.scrollY > 30) {
        header.style.background = 'rgba(7, 9, 14, 0.96)';
        header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.6)';
    } else {
        header.style.background = 'rgba(7, 9, 14, 0.85)';
        header.style.boxShadow = 'none';
    }
});

// 3. Smooth Scroll with Header Offset for Anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#' || targetId === '') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            const headerHeight = document.getElementById('header') ? document.getElementById('header').offsetHeight : 80;
            const topPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 10;
            
            window.scrollTo({
                top: topPosition,
                behavior: 'smooth'
            });
        }
    });
});

// 4. Interactive Cost Calculator
function calculateTotal() {
    const carTypeRadio = document.querySelector('input[name="carType"]:checked');
    const multiplier = carTypeRadio ? parseFloat(carTypeRadio.value) : 1.0;
    
    let baseSum = 0;
    document.querySelectorAll('.calc-service:checked').forEach(cb => {
        baseSum += parseFloat(cb.value);
    });

    const totalBeforeDiscount = Math.round(baseSum * multiplier);
    const finalPrice = Math.round(totalBeforeDiscount * 0.9); // 10% discount

    const oldPriceEl = document.getElementById('calcOldPrice');
    const currentPriceEl = document.getElementById('calcCurrentPrice');

    if (oldPriceEl && currentPriceEl) {
        oldPriceEl.textContent = totalBeforeDiscount.toLocaleString('ru-RU') + ' ₽';
        currentPriceEl.textContent = finalPrice.toLocaleString('ru-RU') + ' ₽';
    }
    
    return {
        total: finalPrice,
        beforeDiscount: totalBeforeDiscount
    };
}

// Initial calculation & phone masks on load
document.addEventListener('DOMContentLoaded', () => {
    calculateTotal();
    initPhoneMasks();
});

// 5. Universal Modal Manager (Desktop Dialog / Mobile Bottom Sheet)
const modal = document.getElementById('bookingModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalServiceType = document.getElementById('modalServiceType');

function openModal(serviceTitle = 'Запись на сервис') {
    if (modalTitle) modalTitle.textContent = serviceTitle;
    if (modalServiceType) modalServiceType.value = serviceTitle;
    if (modalDesc) {
        modalDesc.textContent = `Заполните контакты для услуги «${serviceTitle}». Мастер свяжется с вами в течение 5 минут.`;
    }
    if (modal) modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function openModalWithCalc() {
    const calcResult = calculateTotal();
    const serviceName = `Экспресс-расчет (~${calcResult.total.toLocaleString('ru-RU')} ₽)`;
    openModal(serviceName);
}

function closeModal() {
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on background click
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (modal && modal.classList.contains('active')) closeModal();
        if (mobileNav && mobileNav.classList.contains('active')) toggleMobileMenu();
    }
});

// 6. Pricing Tabs Switching
function switchPriceTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));

    const activeTab = document.getElementById(tabId);
    if (activeTab) activeTab.classList.add('active');

    // Set button active
    const clickedBtn = Array.from(document.querySelectorAll('.tab-btn')).find(b => {
        const attr = b.getAttribute('onclick');
        return attr && attr.includes(tabId);
    });
    if (clickedBtn) clickedBtn.classList.add('active');
}

// 7. FAQ Accordion Toggle
function toggleFaq(item) {
    const isActive = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
    if (!isActive) {
        item.classList.add('active');
    }
}

// 8. Toast Notifications
function showToast(title = 'Заявка принята!', msg = 'Мастер свяжется с вами в течение 5 минут.') {
    const toast = document.getElementById('toastNotification');
    if (!toast) return;

    toast.querySelector('.toast-title').textContent = title;
    toast.querySelector('.toast-msg').textContent = msg;

    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4500);
}

// 9. Phone Input Masking Helper (+7 (XXX) XXX-XX-XX)
function initPhoneMasks() {
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            let val = input.value.replace(/\D/g, '');
            if (val.startsWith('7') || val.startsWith('8')) val = val.substring(1);
            if (val.length > 10) val = val.substring(0, 10);
            
            let formatted = '+7 ';
            if (val.length > 0) formatted += '(' + val.substring(0, 3);
            if (val.length >= 3) formatted += ') ' + val.substring(3, 6);
            if (val.length >= 6) formatted += '-' + val.substring(6, 8);
            if (val.length >= 8) formatted += '-' + val.substring(8, 10);

            input.value = val.length ? formatted : '';
        });
    });
}

// 10. Form Submissions
function handleFormSubmitGeneric(e, formId) {
    e.preventDefault();
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalContent = submitBtn.innerHTML;

    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>Отправка...</span>';
    submitBtn.disabled = true;

    setTimeout(() => {
        submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> <span>Успешно!</span>';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';

        showToast('Заявка успешно отправлена!', 'Персональный инженер VORTEX MOTORS свяжется с вами в течение 5 минут.');

        setTimeout(() => {
            form.reset();
            submitBtn.innerHTML = originalContent;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
            if (modal && modal.classList.contains('active')) {
                closeModal();
            }
        }, 1600);
    }, 900);
}

function handleQuickSubmit(e) {
    handleFormSubmitGeneric(e, 'heroQuickForm');
}

function handleMainSubmit(e) {
    handleFormSubmitGeneric(e, 'contactForm');
}

function handleModalSubmit(e) {
    handleFormSubmitGeneric(e, 'modalForm');
}
