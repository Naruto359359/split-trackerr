// Простая логика для трекера расходов
console.log('Трекер расходов загружен!');

function calculateTotal() {
    const expenses = JSON.parse(localStorage.getItem('expenses') || '[]');
    const total = expenses.reduce((sum, item) => sum + item.amount, 0);
    return total;
}

function saveExpense(name, amount) {
    const expenses = JSON.parse(localStorage.getItem('expenses') || '[]');
    expenses.push({
        id: Date.now(),
        name: name,
        amount: parseInt(amount),
        date: new Date().toLocaleString()
    });
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

// Проверка Telegram Web App
if (typeof Telegram !== 'undefined') {
    console.log('Telegram Web App обнаружен');
    Telegram.WebApp.ready();
}