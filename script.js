/* ===================================
   1. قائمة التنقل على الموبايل
   =================================== */
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    
    // تغيير الأيقونة بين الثلاث خطوط وال X
    const icon = menuToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// إغلاق القائمة عند الضغط على رابط
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.querySelector('i').classList.remove('fa-times');
        menuToggle.querySelector('i').classList.add('fa-bars');
    });
});

/* ===================================
   2. تغيير لون القائمة عند التمرير
   =================================== */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 0';
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.padding = '15px 0';
        navbar.style.background = '#ffffff';
        navbar.style.backdropFilter = 'none';
    }
});

/* ===================================
   3. إرسال نموذج التواصل
   =================================== */
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // جمع البيانات من النموذج
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // التحقق من البيانات
        if (name && email && message) {
            // عرض رسالة نجاح
            showNotification('شكراً لك! تم إرسال رسالتنا بنجاح.', 'success');
            
            // مسح النموذج
            contactForm.reset();
        } else {
            showNotification('يرجى ملء جميع الحقول المطلوبة.', 'error');
        }
    });
}

/* ===================================
   4. دالة إظهار الإشعارات
   =================================== */
function showNotification(message, type) {
    // إنشاء عنصر الإشعار
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
        <button class="close-notification"><i class="fas fa-times"></i></button>
    `;
    
    // إضافة الأنماط
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 15px 30px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 15px;
        animation: slideDown 0.3s ease;
        font-family: 'Tajawal', sans-serif;
        min-width: 300px;
        justify-content: center;
    `;
    
    // إضافة للصفحة
    document.body.appendChild(notification);
    
    // إغلاق الإشعار
    const closeBtn = notification.querySelector('.close-notification');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // إخفاء الإشعار تلقائياً بعد 5 ثوانٍ
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

/* ===================================
   5. تأثير الأنيميشن عند التمرير
   =================================== */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// تطبيق الأنيميشن على العناصر
const animateElements = document.querySelectorAll(
    '.card, .facility-item, .about-text, .about-image, .info-item'
);

animateElements.forEach(el => {
    el.classList.add('animate-hidden');
    observer.observe(el);
});

/* ===================================
   6. أزرار الحزم (أحجز الآن)
   =================================== */
const bookButtons = document.querySelectorAll('.btn-card');

bookButtons.forEach(button => {
    button.addEventListener('click', function() {
        const card = this.closest('.card');
        const packageName = card.querySelector('h3').textContent;
        
        // التمرير لقسم التواصل
        document.getElementById('contact').scrollIntoView({
            behavior: 'smooth'
        });
        
        // إضافة رسالة افتراضية
        setTimeout(() => {
            const messageField = document.getElementById('message');
            messageField.value = `مرحباً، أرغب في حزمة: ${packageName}`;
            messageField.focus();
        }, 500);
    });
});

/* ===================================
   7. التمرير السلس للروابط
   =================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/* ===================================
   8. تأثيرات إضافية للبطاقات
   =================================== */
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

/* ===================================
   9. تأثير العد التنازلي للصور
   =================================== */
const images = document.querySelectorAll('img');

images.forEach(img => {
    img.addEventListener('load', function() {
        this.classList.add('loaded');
    });
});

/* ===================================
   10. إضافة أنيميشن للأنماط
   =================================== */
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translate(-50%, -20px);
        }
        to {
            opacity: 1;
            transform: translate(-50%, 0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translate(-50%, 0);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -20px);
        }
    }
    
    .animate-hidden {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .animate-visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .notification button {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        font-size: 1rem;
    }
    
    .close-notification {
        margin-right: 10px;
        opacity: 0.8;
    }
    
    .close-notification:hover {
        opacity: 1;
    }
`;

document.head.appendChild(style);

/* ===================================
   11. حفظ بيانات النموذج في LocalStorage
   =================================== */
const inputs = document.querySelectorAll('#contactForm input, #contactForm textarea');

inputs.forEach(input => {
    // استعادة البيانات المحفوظة
    const savedValue = localStorage.getItem(input.id);
    if (savedValue) {
        input.value = savedValue;
    }
    
    // حفظ البيانات عند الكتابة
    input.addEventListener('input', function() {
        localStorage.setItem(this.id, this.value);
    });
});

// مسح البيانات بعد الإرسال الناجح
if (contactForm) {
    contactForm.addEventListener('submit', function() {
        inputs.forEach(input => {
            localStorage.removeItem(input.id);
        });
    });
}