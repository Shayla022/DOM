const addInput = document.querySelector('.right input[type="text"]');
const addBtn = document.querySelector(".right button");
const searchInput = document.querySelectorAll('.right input[type="text"]')[1];
const leftDiv = document.querySelector(".left");

// Add Item
addBtn.addEventListener("click", () => {
  const value = addInput.value.trim();

  if (value === "") {
    alert("Dhayan Do!");
    return;
  }

  const itemDiv = document.createElement("div");
  itemDiv.className = "item";

  const span = document.createElement("span");
  span.textContent = value;

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "X";

  deleteBtn.addEventListener("click", () => {
    itemDiv.remove();
  });

  itemDiv.appendChild(span);
  itemDiv.appendChild(deleteBtn);

  leftDiv.appendChild(itemDiv);

  addInput.value = "";
});

// Delete existing items 
document.querySelectorAll(".delete-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.target.parentElement.remove();
  });
});

// Search Items
searchInput.addEventListener("keyup", () => {
  const filter = searchInput.value.toLowerCase();
  const items = document.querySelectorAll(".left .item");

  items.forEach((item) => {
    const text = item.querySelector("span").textContent.toLowerCase();

    if (text.includes(filter)) {
      item.style.display = "flex";
    } else {
      item.style.display = "none";
    }
  });
});
