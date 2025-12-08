import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getDatabase, ref, set, push, onValue, update, remove } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDOdNw-_yrIzeKVon7TbAFzAXT7wLemMv8",
  authDomain: "receiptsaver-c03cf.firebaseapp.com",
  projectId: "receiptsaver-c03cf",
  storageBucket: "receiptsaver-c03cf.firebasestorage.app",
  messagingSenderId: "507941855522",
  appId: "1:507941855522:web:169761212528655434857b",
  measurementId: "G-YXKSZSL916"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
console.log(db);

// Add Receipt Button
document.getElementById("addBtn").addEventListener("click", () => {
  const title = document.getElementById("titleInput").value.trim();
  const amount = document.getElementById("amountInput").value.trim();
  const date = document.getElementById("dateInput").value;

  if (!title || !amount || !date) {
    alert("Please fill all fields");
    return;
  }

  const receiptsRef = ref(db, "receipts");
  const newReceipt = push(receiptsRef);

  set(newReceipt, { title, amount, date });

  // Clear inputs
  document.getElementById("titleInput").value = "";
  document.getElementById("amountInput").value = "";
  document.getElementById("dateInput").value = "";
});

// Display receipts in table
const receiptsRef = ref(db, "receipts");
onValue(receiptsRef, (snapshot) => {
  const tableBody = document.getElementById("tableBody");
  tableBody.innerHTML = "";

  const data = snapshot.val();
  if (!data) return;

  Object.keys(data).forEach((id) => {
    const receipt = data[id];
    tableBody.innerHTML += `
      <tr>
        <td>${receipt.title}</td>
        <td>$${receipt.amount}</td>
        <td>${receipt.date}</td>
        <td>
          <button onclick="editReceipt('${id}', '${receipt.title}', '${receipt.amount}', '${receipt.date}')">Edit</button>
          <button onclick="deleteReceipt('${id}')">Delete</button>
        </td>
      </tr>
    `;
  });
});

// Edit Receipt
window.editReceipt = function(id, title, amount, date) {
  const newTitle = prompt("Edit Receipt Name:", title);
  const newAmount = prompt("Edit Amount:", amount);
  const newDate = prompt("Edit Date:", date);

  if (newTitle && newAmount && newDate) {
    update(ref(db, "receipts/" + id), { title: newTitle, amount: newAmount, date: newDate });
  }
};

// Delete Receipt
window.deleteReceipt = function(id) {
  if (confirm("Are you sure you want to delete this receipt?")) {
    remove(ref(db, "receipts/" + id));
  }
};
