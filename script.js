        const cursor = document.getElementById('cursor');
        const cursorRing = document.getElementById('cursorRing');
        let mouseX = 0, mouseY = 0;
        let ringX = 0, ringY = 0;
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
        });
        function animateRing() {
            ringX += (mouseX - ringX) * 0.12;
            ringY += (mouseY - ringY) * 0.12;
            cursorRing.style.left = ringX + 'px';
            cursorRing.style.top = ringY + 'px';
            requestAnimationFrame(animateRing);
        }
        animateRing();
        document.querySelectorAll('a, button, .srv-card, .why-item, .price-card, .step').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('active');
                cursorRing.classList.add('active');
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('active');
                cursorRing.classList.remove('active');
            });
        });
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 60);
        });
        const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobileMenu');
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            mobileMenu.classList.toggle('open');
        });
        function closeMenu() {
            hamburger.classList.remove('open');
            mobileMenu.classList.remove('open');
        }
        


// Telefon raqamiga avtomatik +998 qo'shish
const phoneInput = document.getElementById('fphone');
phoneInput.addEventListener('input', function() {
    let value = this.value.replace(/\D/g, ''); // faqat raqamlarni qoldirish
    if (value.startsWith('998')) {
        value = value.slice(3);
    }
    this.value = '+998 ' + value;
});
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    // Elementlarni olish
    const nameField    = document.getElementById('fname');
    const phoneField   = document.getElementById('fphone');
    const carField     = document.getElementById('fcar');
    const serviceField = document.getElementById('fservice');
    const msgField     = document.getElementById('fmsg');

    const name    = nameField.value.trim();
    const phone   = phoneField.value.trim();
    const car     = carField.value.trim();
    const service = serviceField.value;
    const msg     = msgField.value.trim();

    let isValid = true;

    // Barcha majburiy maydonlarni tekshirish
    if (!name) {
        nameField.style.borderColor = '#ff4444';
        isValid = false;
    } else {
        nameField.style.borderColor = '';
    }

    if (!phone || phone.length < 9) {
        phoneField.style.borderColor = '#ff4444';
        isValid = false;
    } else {
        phoneField.style.borderColor = '';
    }

    if (!car) {
        carField.style.borderColor = '#ff4444';
        isValid = false;
    } else {
        carField.style.borderColor = '';
    }

    if (!service) {
        serviceField.style.borderColor = '#ff4444';
        isValid = false;
    } else {
        serviceField.style.borderColor = '';
    }

    // Agar biror maydon to'ldirilmagan bo'lsa
    if (!isValid) {
        alert("Iltimos, barcha majburiy maydonlarni to'ldiring!");
        return;
    }

    // ================== TELEGRAM MA'LUMOTLARI ==================
    const BOT_TOKEN = "8785839967:AAF2yCTi6S7Ye8Uk4BUCXp4iCEnCAjD4M_8";
    const CHAT_ID   = "6494300568";
    // ==========================================================

    const text = `
🔔 *Yangi ariza keldi!*

👤 *Ism:* ${name}
📞 *Telefon:* +998${phone.replace('+998', '')}
🚗 *Mashina:* ${car}
🔧 *Xizmat turi:* ${service}
💬 *Qo'shimcha:* ${msg || 'Yo‘q'}
    `.trim();

    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: text,
                parse_mode: "Markdown"
            })
        });

        if (response.ok) {
            alert("✅ Arizangiz muvaffaqiyatli yuborildi!\nTez orada siz bilan bog'lanamiz.");
            contactForm.reset();
            
            // Qizil ranglarni tozalash
            [nameField, phoneField, carField, serviceField].forEach(field => {
                field.style.borderColor = '';
            });
        } else {
            alert("Xatolik yuz berdi. Iltimos qayta urinib ko'ring.");
        }
    } catch (error) {
        alert("Internet aloqasi muammosi. Keyinroq urinib ko'ring.");
    }
});