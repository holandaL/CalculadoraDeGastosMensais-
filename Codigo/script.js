let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

const expenseForm = document.getElementById('expense-form');
const expenseList = document.getElementById('expense-list');
const totalGeneralEl = document.getElementById('total-general');
const categoryTotalsEl = document.getElementById('category-totals');
const barChartEl = document.getElementById('bar-chart');

function saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

function updateSummary() {
    let totalGeneral = 0;
    const totalsByCategory = {};

    expenses.forEach(expense => {
        const { value, category } = expense;
        totalGeneral += value;
        totalsByCategory[category] = (totalsByCategory[category] || 0) + value;
    });

    totalGeneralEl.textContent = `R$ ${totalGeneral.toFixed(2)}`;

    categoryTotalsEl.innerHTML = '';
    for (const category in totalsByCategory) {
        const p = document.createElement('p');
        p.textContent = `${category}: `;
        const strong = document.createElement('strong');
        strong.textContent = `R$ ${totalsByCategory[category].toFixed(2)}`;
        p.appendChild(strong);
        categoryTotalsEl.appendChild(p);
    }

    generateBarChart(totalsByCategory, totalGeneral);
}

function generateBarChart(totalsByCategory, totalGeneral) {
    barChartEl.innerHTML = '';
    const maxBarWidth = 100;

    for (const category in totalsByCategory) {
        const total = totalsByCategory[category];
        const percentage = totalGeneral > 0 ? (total / totalGeneral) * maxBarWidth : 0;

        const barDiv = document.createElement('div');
        barDiv.className = 'chart-bar';
        barDiv.style.width = `0%`;
        barDiv.textContent = `${category}: R$ ${total.toFixed(2)}`;
        barChartEl.appendChild(barDiv);

        setTimeout(() => {
            barDiv.style.width = `${Math.max(5, percentage)}%`;
        }, 50);
    }
}

function addExpense(e) {
    e.preventDefault();
    const valueInput = document.getElementById('value');
    const categoryInput = document.getElementById('category');
    const descriptionInput = document.getElementById('description');

    const value = parseFloat(valueInput.value);
    const category = categoryInput.value;
    const description = descriptionInput.value.trim();

    if (!value || value <= 0 || !category || !description) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    expenses.push({ value, category, description });
    saveExpenses();
    expenseForm.reset();
    displayExpenses();
    updateSummary();
}

function removeExpense(index) {
    expenses.splice(index, 1);
    saveExpenses();
    displayExpenses();
    updateSummary();
}

function displayExpenses() {
    expenseList.innerHTML = '';

    if (expenses.length === 0) {
        expenseList.innerHTML = '<li class="empty-list-message">Nenhuma despesa adicionada ainda.</li>';
        return;
    }

    expenses.forEach((expense, index) => {
        const li = document.createElement('li');

        const details = document.createElement('div');
        details.className = 'expense-details';
        const strongCat = document.createElement('strong');
        strongCat.className = 'expense-category';
        strongCat.textContent = expense.category;
        details.appendChild(strongCat);
        details.append(` | ${expense.description}`);

        const valueSpan = document.createElement('span');
        valueSpan.className = 'expense-value';
        valueSpan.textContent = `R$ ${expense.value.toFixed(2)}`;

        li.appendChild(details);
        li.appendChild(valueSpan);
        expenseList.appendChild(li);
    });
}

expenseForm.addEventListener('submit', addExpense);
displayExpenses();
updateSummary();
