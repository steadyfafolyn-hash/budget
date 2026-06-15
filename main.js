// DOM selection
const budget_input = document.querySelector("#budget-input");
const set_budget_btn = document.querySelector("#set-budget-btn");

const expense_title_input = document.querySelector("#expense-title-input");
const expense_cost_input = document.querySelector("#expense-cost-input");
const check_amount_btn = document.querySelector("#check-amount-btn");

const total_budget_display = document.querySelector("#total-budget-display");
const total_expenses_display = document.querySelector(
  "#total-expenses-display",
);
const balance_display = document.querySelector("#balance-display");
const expense_list = document.querySelector(".expense-list");

// Application State Tracking Global Objects
let globalBudget = 0;
const expenseArray = [];

// Core calculation function to sync state changes to UI view
function updateSummaryTotals() {
  let totalExpensesCalculated = 0;
  expenseArray.forEach(function (expense) {
    totalExpensesCalculated += expense.expense_cost;
  });

  const remainingBalanceCalculated = globalBudget - totalExpensesCalculated;

  total_budget_display.innerHTML = globalBudget;
  total_expenses_display.innerHTML = totalExpensesCalculated;
  balance_display.innerHTML = remainingBalanceCalculated;
}

// Global UI Rendering loop template function
function renderExpenseList() {
  expense_list.innerHTML = "";

  expenseArray.forEach(function (item) {
    expense_list.innerHTML += `
      <div class="expense-item">
        <div class="expense-title-wrapper">
          <div class="status-indicator"></div>
          <div class="expense-title-text">${item.expense_title}</div>
        </div>
        <div class="expense-cost-text">${item.expense_cost}</div>
        <div class="expense-actions">
          <button type="button" class="icon-btn icon-edit" onclick="editExpenseFunc(${item.expense_id})">
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg>
          </button>
          <button type="button" class="icon-btn icon-delete" onclick="deleteExpenseFunc(${item.expense_id})">
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
          </button>
        </div>
      </div>`;
  });
}

// Handler function to process budget changes
function setBudgetFunc() {
  console.log("Set budget function called...");
  const budget_input_value = budget_input.value.trim();

  if (budget_input_value === "" || parseFloat(budget_input_value) < 0) {
    alert("Input field cannot be empty and must be valid numeric entry!");
    return;
  }

  globalBudget = parseFloat(budget_input_value);
  updateSummaryTotals();
  budget_input.value = "";
}

// Handler function to append new operational expenses
function addExpenseFunc() {
  console.log("Add expense function called...");

  const expense_title_raw = expense_title_input.value.trim();
  const expense_cost_raw = expense_cost_input.value.trim();
  const expense_title_uppercase = expense_title_raw.toUpperCase();

  if (expense_title_uppercase === "" || expense_cost_raw === "") {
    alert("Input fields cannot be empty!");
    return;
  }

  const parsedCost = parseFloat(expense_cost_raw);
  if (parsedCost <= 0) {
    alert("Cost field must be a valid number above zero!");
    return;
  }

  const expense = {
    expense_id: new Date().getTime(),
    expense_title: expense_title_uppercase,
    expense_cost: parsedCost,
    created_at: new Date(),
  };

  expenseArray.push(expense);
  console.log(expenseArray);

  renderExpenseList();
  updateSummaryTotals();

  expense_title_input.value = "";
  expense_cost_input.value = "";
}

// Edit function: Populates inputs with existing data and removes item from current state computation array
window.editExpenseFunc = function (targetId) {
  console.log("Edit operational tracking ID initiated:", targetId);

  // Locate the targeted tracking element
  const targetItem = expenseArray.find(function (item) {
    return item.expense_id === targetId;
  });

  if (!targetItem) return;

  // Send the values back to the upper form input blocks for modification
  expense_title_input.value = targetItem.expense_title;
  expense_cost_input.value = targetItem.expense_cost;

  // Remove the old tracking item entry out of state array index
  const targetIndex = expenseArray.findIndex(function (item) {
    return item.expense_id === targetId;
  });
  if (targetIndex > -1) {
    expenseArray.splice(targetIndex, 1);
  }

  // Rerender lists and refresh active totals dashboard counters
  renderExpenseList();
  updateSummaryTotals();
};

// Global removal workflow function
window.deleteExpenseFunc = function (targetId) {
  console.log("Delete operational tracking ID initiated:", targetId);

  const targetIndex = expenseArray.findIndex(function (item) {
    return item.expense_id === targetId;
  });

  if (targetIndex > -1) {
    expenseArray.splice(targetIndex, 1);
  }

  renderExpenseList();
  updateSummaryTotals();
};

// Event listener bindings
set_budget_btn.addEventListener("click", setBudgetFunc);
check_amount_btn.addEventListener("click", addExpenseFunc);
