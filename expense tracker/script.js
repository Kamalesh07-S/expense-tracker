
const form = document.getElementById('taskForm');
const expenseList = document.getElementById('expenseList');

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function saveExpenses() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

function createExpenseElement(expense, index) {
    const div = document.createElement('div');
    div.className = 'expense-item';
    div.innerHTML = `
        <span>${expense.name}</span>
        <span>$${expense.amount}</span>
        <span>${expense.category}</span>
        <span>${expense.date}</span>
        <button onclick="deleteExpense(${index})">Delete</button>
    `;
    return div;
}

function renderExpenses() {
    expenseList.innerHTML = '';
    expenses.forEach((expense, index) => {
        expenseList.appendChild(createExpenseElement(expense, index));
    });
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    saveExpenses();
    renderExpenses();
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const expense = {
        name: document.getElementById('EMPLOYEE NAME').value,
        amount: document.getElementById('taskDesc').value,
        category: document.getElementById('cat').value,
        date: document.getElementById('Date').value
    };

    expenses.push(expense);
    saveExpenses();
    renderExpenses();
    form.reset();
});

renderExpenses();
