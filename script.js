/**
 * Кондитерская «Небо в шоколаде» — скрипт навигации и интерактивности
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Плавная навигация при клике по карточкам и якорным ссылкам
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                
                // Вычисляем высоту хедера с учетом sticky позиционирования
                const headerHeight = document.querySelector('.header').offsetHeight || 70;
                const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - headerHeight - 20;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Добавляем класс подсветки целевой секции
                targetElement.classList.add('section-highlight');
                setTimeout(() => {
                    targetElement.classList.remove('section-highlight');
                }, 1500);
            }
        });
    });

    // 2. Интерактивное переключение вкладок / фильтрация (если нужно выделить активную карточку или секцию)
    const catalogSections = document.querySelectorAll('.catalog-section');
    const navCards = document.querySelectorAll('.nav-card');

    // Функция отслеживания активной секции при прокрутке
    window.addEventListener('scroll', () => {
        let scrollPos = window.scrollY + 200;

        catalogSections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navCards.forEach(card => {
                    card.classList.remove('active-nav-card');
                    if (card.getAttribute('href') === `#${sectionId}`) {
                        card.classList.add('active-nav-card');
                    }
                });
            }
        });
    });
});
