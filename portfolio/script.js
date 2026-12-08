// --- 1. ПЕРЕКЛЮЧАТЕЛЬ ТЕМ ---
const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Проверяем сохраненную тему
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-theme');
    toggleBtn.textContent = '☀️ Тема';
}

toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    
    if (body.classList.contains('dark-theme')) {
        toggleBtn.textContent = '☀️ Тема';
        localStorage.setItem('theme', 'dark');
    } else {
        toggleBtn.textContent = '🌙 Тема';
        localStorage.setItem('theme', 'light');
    }
});

// --- 2. ФИЛЬТР ПРОЕКТОВ ---
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // 1. Убираем класс active у всех кнопок
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // 2. Добавляем класс active на нажатую кнопку
        button.classList.add('active');

        // 3. Берем значение фильтра из кнопки (all, study или hobby)
        const filterValue = button.getAttribute('data-filter');

        // 4. Проходимся по всем карточкам и показываем/скрываем их
        projectCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = ''; // Показываем
            } else {
                card.style.display = 'none'; // Скрываем
            }
        });
    });
});