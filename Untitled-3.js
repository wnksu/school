// Функция для переключения мобильного меню
function toggleMenu() {
    const nav = document.getElementById('main-nav');
    nav.classList.toggle('active');
}

// --- Пример логики для страницы с уроком (если бы она была здесь) ---

/**
 • Функция для проверки ответа пользователя в тестовом блоке
 • @param {string} correct_answer - Правильный ответ для сравнения
 • @param {string} input_id - ID поля ввода пользователя
 • @param {string} result_id - ID элемента для вывода результата
 */
function checkAnswer(correct_answer, input_id, result_id) {
    const userAnswer = document.getElementById(input_id).value.trim();
    const resultElement = document.getElementById(result_id);

    // Нормализация ответа (для чисел)
    const normalizedAnswer = userAnswer.replace(',', '.');

    if (normalizedAnswer === correct_answer) {
        resultElement.textContent = '✅ Верно! Отлично.';
        resultElement.style.color = 'green';
    } else {
        resultElement.textContent = '❌ Неверно. Попробуйте ещё раз или посмотрите решение.';
        resultElement.style.color = 'red';
    }
}

// Пример использования: checkAnswer('1.5', 'answer1', 'result1');