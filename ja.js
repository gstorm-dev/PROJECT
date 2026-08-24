function displayExpenses() {

    expenseList.innerHTML = "";

    expenses.forEach(function(expense) {

        let item = document.createElement("div");

        item.className =
            "flex justify-between items-center bg-gray-50 p-4 rounded-lg border";


        let details = document.createElement("div");


        let description = document.createElement("h3");
        description.className = "font-semibold text-gray-800";
        description.textContent = expense.description;


        let info = document.createElement("p");
        info.className = "text-sm text-gray-500";
        info.textContent = expense.category + " • " + expense.date;


        let amount = document.createElement("p");
        amount.className = "font-bold text-gray-800";
        amount.textContent = "₦" + expense.amount;


        details.appendChild(description);
        details.appendChild(info);

        item.appendChild(details);
        item.appendChild(amount);

        expenseList.appendChild(item);
    });
}
if (!description.value.trim() || !amount.value || !category.value || !date.value) {
        alert("Please complete all expense fields.");
        return;
      }