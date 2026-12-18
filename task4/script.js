
const form = document.getElementById("transactionForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const filterInput = document.getElementById("filter");
const transactionList = document.getElementById("transactionList");

let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

let editId = null;

// Set today's date
dateInput.value = new Date().toISOString().split("T")[0];

// Save transactions
function saveData() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Format currency
function formatMoney(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
}

// Add or update transaction
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);

    if (!title || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid name and amount.");
        return;
    }

    const transaction = {
        id: editId ?? Date.now(),
        title: title,
        amount: amount,
        type: typeInput.value,
        category: categoryInput.value,
        date: dateInput.value
    };

    if (editId !== null) {
        transactions = transactions.map(item =>
            item.id === editId ? transaction : item
        );
        editId = null;
        form.querySelector("button").textContent = "Add Transaction";
    } else {
        transactions.push(transaction);
    }

    saveData();
    updateDashboard();
    form.reset();
    dateInput.value = new Date().toISOString().split("T")[0];
});

// Update dashboard
function updateDashboard() {
    const income = transactions
        .filter(t => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);

    document.getElementById("income").textContent = formatMoney(income);
    document.getElementById("expense").textContent = formatMoney(expense);
    document.getElementById("balance").textContent =
        formatMoney(income - expense);

    displayTransactions();
}

// Display transaction history
function displayTransactions() {
    transactionList.innerHTML = "";

    const filter = filterInput.value;

    const filtered = transactions.filter(t =>
        filter === "all" || t.type === filter
    );

    if (filtered.length === 0) {
        transactionList.innerHTML = "<p>No transactions found.</p>";
        return;
    }

    filtered.sort((a, b) => b.date.localeCompare(a.date));

    filtered.forEach(t => {
        const item = document.createElement("div");
        item.className = "transaction-item";

        const details = document.createElement("div");
        details.className = "transaction-details";

        const heading = document.createElement("strong");
        heading.textContent = t.title;

        const info = document.createElement("small");
        info.textContent = `${t.category} • ${t.date}`;

        details.append(heading, info);

        const amount = document.createElement("strong");
        amount.className = t.type;
        amount.textContent =
            `${t.type === "income" ? "+" : "-"}${formatMoney(t.amount)}`;

        const actions = document.createElement("div");
        actions.className = "actions";

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.addEventListener("click", () => editTransaction(t.id));

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";
        deleteBtn.addEventListener("click", () => deleteTransaction(t.id));

        actions.append(editBtn, deleteBtn);
        item.append(details, amount, actions);
        transactionList.appendChild(item);
    });
}

// Edit transaction
function editTransaction(id) {
    const t = transactions.find(item => item.id === id);
    if (!t) return;

    titleInput.value = t.title;
    amountInput.value = t.amount;
    typeInput.value = t.type;
    categoryInput.value = t.category;
    dateInput.value = t.date;

    editId = id;
    form.querySelector("button").textContent = "Update Transaction";

    form.scrollIntoView({ behavior: "smooth" });
}

// Delete transaction
function deleteTransaction(id) {
    if (!confirm("Are you sure you want to delete this transaction?")) {
        return;
    }

    transactions = transactions.filter(t => t.id !== id);

    if (editId === id) {
        editId = null;
        form.reset();
        form.querySelector("button").textContent = "Add Transaction";
    }

    saveData();
    updateDashboard();
}

// Filter transactions
filterInput.addEventListener("change", displayTransactions);

// Initial dashboard
updateDashboard();
