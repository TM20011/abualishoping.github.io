<script>
// نمایش تاریخ شمسی
function showPersianDate() {
const now = new Date();
const persianDate = new Intl.DateTimeFormat('fa-IR', {
weekday: 'long',
year: 'numeric',
month: 'long',
day: 'numeric',
}).format(now);

document.getElementById('persian-date').textContent = persianDate;

// به‌روزرسانی کپی‌رایت
const year = new Intl.DateTimeFormat('fa-IR', {
year: 'numeric',
}).format(now);
document.getElementById('copyright').textContent =
`© ${year} فروشگاه اینترنتی تک استور. تمامی حقوق محفوظ است.`;
}

// منوی موبایل - فقط در حالت موبایل کار کند
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuBtn) {
mobileMenuBtn.addEventListener('click', function () {
navMenu.classList.toggle('active');

// تغییر آیکون منو
const icon = this.querySelector('i');
if (icon.classList.contains('ri-menu-line')) {
  icon.classList.remove('ri-menu-line');
  icon.classList.add('ri-close-line');
} else {
  icon.classList.remove('ri-close-line');
  icon.classList.add('ri-menu-line');
}
});
}

// بستن منو هنگام کلیک روی لینک
document.querySelectorAll('.nav-menu a').forEach((link) => {
link.addEventListener('click', () => {
navMenu.classList.remove('active');

// بازگرداندن آیکون منو به حالت اول
const menuBtn = document.querySelector('.mobile-menu-btn i');
if (menuBtn) {
  menuBtn.classList.remove('ri-close-line');
  menuBtn.classList.add('ri-menu-line');
}
});
});

// افزودن به سبد خرید
document.querySelectorAll('.btn-add-cart').forEach((button) => {
button.addEventListener('click', function () {
const cuCount = parseInt(
  document.querySelector('.cart-count').textContent,
);
document.querySelector('.cart-count').textContent = (
  cuCount + 1
).toLocaleString('fa-IR');

// انیمیشن دکمه
this.style.transform = 'scale(0.95)';
setTimeout(() => {
  this.style.transform = '';
}, 200);

// نمایش پیام
const proName =
  this.closest('.pro-card').querySelector('.pro-title').textContent;
showNotification(`"${proName}" به سبد خرید اضافه شد!`);
});
});

// فرم خبرنامه
document
.querySelector('.nl-form')
.addEventListener('submit', function (e) {
e.preventDefault();
const email = this.querySelector('input[type="email"]').value;
if (email) {
  showNotification(`ایمیل ${email} با موفقیت در خبرنامه ثبت شد!`);
  this.reset();
}
});

// دکمه بازگشت به بالا
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
if (window.pageYOffset > 300) {
backToTopBtn.classList.add('show');
} else {
backToTopBtn.classList.remove('show');
}
});

backToTopBtn.addEventListener('click', () => {
window.scrollTo({
top: 0,
behavior: 'smooth',
});
});

// نمایش اعلان
function showNotification(message) {
const notification = document.createElement('div');
notification.style.cssText = `
      position: fixed;
      top: 20px;
      left: 20px;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: white;
      padding: 1rem 1.5rem;
      border-radius: var(--border-radius);
      box-shadow: var(--shadow-lg);
      z-index: 10000;
      transform: translateX(-150%);
      transition: transform 0.3s ease;
      max-width: 350px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 10px;
  `;

notification.innerHTML = `
      <i class="ri-checkbox-circle-line" style="font-size: 1.2rem;"></i>
      ${message}
  `;

document.body.appendChild(notification);

setTimeout(() => {
notification.style.transform = 'translateX(0)';
}, 100);

setTimeout(() => {
notification.style.transform = 'translateX(-150%)';
setTimeout(() => {
  document.body.removeChild(notification);
}, 300);
}, 3000);
}

// نمایش تاریخ هنگام لود صفحه
document.addEventListener('DOMContentLoaded', showPersianDate);

// فرمت اعداد به فارسی
function formatNumbers() {
document.querySelectorAll('.cu-price, .old-price').forEach((price) => {
let text = price.textContent;
text = text.replace(/,/g, '');
if (!isNaN(text)) {
  price.textContent = parseInt(text).toLocaleString('fa-IR');
}
});

document
.querySelectorAll('.cart-count, .rating-count')
.forEach((element) => {
  let text = element.textContent;
  text = text.replace(/\d+/g, (match) => {
    return match.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
  });
  element.textContent = text;
});
}

// اجرا هنگام لود صفحه
window.addEventListener('load', function () {
formatNumbers();

// انیمیشن‌های اسکرول
const observerOptions = {
threshold: 0.1,
rootMargin: '0px 0px -50px 0px',
};

const observer = new IntersectionObserver((entries) => {
entries.forEach((entry) => {
  if (entry.isIntersecting) {
    entry.target.style.opacity = '1';
    entry.target.style.transform = 'translateY(0)';
  }
});
}, observerOptions);

document
.querySelectorAll('.ad-card, .pro-card, .ft-item')
.forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
});
</script>