var form = document.getElementById('expenseForm');
var list = document.getElementById('list');
var clearAllBtn = document.getElementById('clearAll');
var transactions = JSON.parse(localStorage.getItem('expenseTrackerData')) || [];

function saveData() {
  localStorage.setItem('expenseTrackerData', JSON.stringify(transactions));
}

function updateSummary() {
  var income = 0;
  var expense = 0;

  transactions.forEach(function(item) {
    if (item.type === 'income') income += item.amount;
    else expense += item.amount;
  });

  document.getElementById('income').textContent = '₹' + income.toFixed(2);
  document.getElementById('expense').textContent = '₹' + expense.toFixed(2);
  document.getElementById('balance').textContent = '₹' + (income - expense).toFixed(2);
}

function renderTransactions() {
  list.innerHTML = '';

  if (transactions.length === 0) {
    list.innerHTML = '<li>No transactions yet.</li>';
    updateSummary();
    return;
  }

  transactions.forEach(function(item, index) {
    var li = document.createElement('li');
    li.className = item.type;

    li.innerHTML =
      '<div class="item-left"><strong>' + item.title + '</strong><small>' + item.category + '</small></div>' +
      '<div>₹' + item.amount.toFixed(2) + '</div>' +
      '<button class="delete-btn" data-index="' + index + '">Delete</button>';

    list.appendChild(li);
  });

  updateSummary();
}

list.addEventListener('click', function(e) {
  if (e.target.classList.contains('delete-btn')) {
    var index = Number(e.target.getAttribute('data-index'));
    transactions.splice(index, 1);
    saveData();
    renderTransactions();
  }
});

clearAllBtn.addEventListener('click', function() {
  transactions = [];
  saveData();
  renderTransactions();
});

form.addEventListener('submit', function(e) {
  e.preventDefault();

  var title = document.getElementById('title').value.trim();
  var amount = parseFloat(document.getElementById('amount').value);
  var type = document.getElementById('type').value;
  var category = document.getElementById('category').value;

  if (!title || isNaN(amount) || amount <= 0) {
    alert('Enter valid details.');
    return;
  }

  transactions.push({
    title: title,
    amount: amount,
    type: type,
    category: category
  });

  saveData();
  form.reset();
  renderTransactions();
});

renderTransactions();