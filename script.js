document.addEventListener('DOMContentLoaded', () => {
    const tabTriggers = document.querySelectorAll('[data-tab]');
    const tabPanels = document.querySelectorAll('.tab-panel');
    const navItems = document.querySelectorAll('.nav-item');

    const openMenuBtn = document.getElementById('openMenuBtn');
    const closeMenuBtn = document.getElementById('closeMenuBtn');
    const menuOverlay = document.getElementById('menuOverlay');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const accordionToggles = document.querySelectorAll('.accordion-toggle');

    function switchTab(tabId) {
        // 1. Подсвечиваем активные кнопки, пилюли и пункты подменю
        tabTriggers.forEach(btn => {
            if (btn.dataset.tab === tabId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // 2. Подсвечиваем главную кнопку в шапке, если выбрана вложенная вкладка
        navItems.forEach(item => {
            const mainBtn = item.querySelector('.nav-item-btn');
            const hasActiveChild = item.querySelector(`[data-tab="${tabId}"]`);
            if (mainBtn && hasActiveChild) {
                mainBtn.classList.add('active');
            }
        });

        // 3. Показываем нужную страницу-вкладку
        tabPanels.forEach(panel => {
            if (panel.id === `tab-${tabId}`) {
                panel.classList.add('active');
            } else {
                panel.classList.remove('active');
            }
        });

        closeMobileMenu();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Клики по всем вкладкам, подвкладкам и пилюлям
    tabTriggers.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetTab = btn.dataset.tab;
            if (targetTab) {
                switchTab(targetTab);
            }
        });
    });

    // Аккордеоны в мобильном меню
    accordionToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const group = toggle.closest('.drawer-group');
            if (group) {
                group.classList.toggle('open');
            }
        });
    });

    // Открытие и закрытие мобильной шторки
    function openMobileMenu() {
        menuOverlay.classList.add('open');
        mobileDrawer.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        menuOverlay.classList.remove('open');
        mobileDrawer.classList.remove('open');
        document.body.style.overflow = '';
    }

    openMenuBtn.addEventListener('click', openMobileMenu);
    closeMenuBtn.addEventListener('click', closeMobileMenu);
    menuOverlay.addEventListener('click', closeMobileMenu);
});