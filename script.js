// declare variable
const itemForm = document.getElementById("item-form");
const itemInput = document.getElementById("item-input");
const itemList = document.getElementById("item-list");
const clearBtn = document.getElementById("clear");
const itemFilter = document.getElementById("filter");
const formBtn = itemForm.querySelector("button");
const filterTit = document.querySelector("#filter-tit");
// const items = itemList.querySelectorAll("li"); global declaration
// add items
function addItem(e) {
  e.preventDefault();
  const newItem = itemInput.value;
  if (itemInput.value === "") {
    alert("Please enter item");
    return;
  }
  // console.log("successfully added");
  //creating new list
    const newList = document.createElement("li");
  newList.appendChild(document.createTextNode(newItem));
  const button = createButton("remove-item btn-link text-red");
  newList.appendChild(button);
  itemList.appendChild(newList); // append with ul
  checkUi();
  itemInput.value = ""; //use to clear input field after adding an item
}
function createButton(btn) {
  const button = document.createElement("button");
  button.className = btn;
  const icon = createIcon("fa-solid fa-xmark");
  button.appendChild(icon);
  return button; // because  Send the button back to where the function was called
}
function createIcon(ic) {
  const icon = document.createElement("i");
  icon.className = ic;
  return icon;
}
// remove item
function removeItem(e) {
  // console.log(e.target.parentElement.classList); testing
  // e.target.remove();
  if (e.target.parentElement.classList.contains("remove-item")) {
    if (confirm("Are you sure to remove ?")) {
      e.target.parentElement.parentElement.remove();
      checkUi();
    }
  }
}
// clear all
function clearAll() {
  // console.log("cleared"); testing
  // itemList.innerHTML = ""; // also same
  if (confirm("Are you sure to clear all ?")) {
    while (itemList.firstChild) {
      itemList.removeChild(itemList.firstChild);
    }
  }
  checkUi();
}

// remove clear all btn
function checkUi() {
  const items = itemList.querySelectorAll("li");
  if (items.length === 0) {
    clearBtn.style.display = "none";
    itemFilter.style.display = "none";
    filterTit.style.display = "none";
  } else {
    clearBtn.style.display = "block";
    itemFilter.style.display = "block";
    filterTit.style.display = "block";
  }
}
// checkUi();
// filter item
function filterItem(e) {
  // 1. get all list item
  const items = itemList.querySelectorAll("li");
    const input = e.target.value.toLowerCase();
  // 2. filter items
  items.forEach((item) => {
    const inputItem = item.textContent.toLowerCase();
      if (inputItem.indexOf(input) != -1) {
      item.style.display = "flex";
    } else {
      item.style.display = "none";
    }
  });
}
itemForm.addEventListener("submit", addItem);
itemList.addEventListener("click", removeItem);
clearBtn.addEventListener("click", clearAll);
itemFilter.addEventListener("input", filterItem);

// // local storage - permanent until remove - does not expire
// // session storage - temporary remove after close tabs
// localStorage.setItem("name", "shenpa");
// console.log(localStorage.getItem("name"));
// localStorage.removeItem("name");
// // localStorage.clear(); clear all data
