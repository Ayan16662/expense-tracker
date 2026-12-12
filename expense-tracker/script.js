
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

function addTransaction() {

    let title = document.getElementById("title").value;
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;

    if (title.trim() === "" || amount <= 0 || !Number.isFinite(amount)) {
        alert("please enter valid details");
        return;
    }

    let obj = {
        id: Date.now(),
        title: title,
        amount: amount,
        type: type
    };

    transactions.push(obj);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    document.getElementById("title").value = "";
    document.getElementById("amount").value = "";

    showTransactions();
}

function showTransactions() {

    let list = document.getElementById("list");

    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach((item) => {

        if (item.type === "income") {
            income += item.amount;
        } else {
            expense += item.amount;
        }

        let li = document.createElement("li");

        let name = document.createElement("span");
        name.textContent = item.title;

        let value = document.createElement("span");
        value.textContent =
            (item.type === "income" ? "+" : "-") +
            "₹" + item.amount;

        value.style.color =
            item.type === "income" ? "green" : "red";

        let btn = document.createElement("button");
        btn.textContent = "delete";

        btn.onclick = function () {
            deleteTransaction(item.id);
        };

        li.append(name, value, btn);
        list.appendChild(li);
    });

    document.getElementById("income").innerText =
        "₹" + income;

    document.getElementById("expense").innerText =
        "₹" + expense;

    document.getElementById("balance").innerText =
        "₹" + (income - expense);
}

function deleteTransaction(id) {

    transactions = transactions.filter(
        (item) => item.id !== id
    );

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    showTransactions();
}

showTransactions();