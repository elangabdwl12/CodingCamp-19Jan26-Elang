const inputBox = document.getElementById("input-box");
const dateBox = document.getElementById("date-box");
const listContainer = document.getElementById("list-container");
const emptyMsg = document.getElementById("empty-msg");
const filterOption = document.getElementById("filter-todo");
const deleteAllBtn = document.getElementById("delete-all-btn");

function addTask() {
  if (inputBox.value === "") {
    alert("Mohon isi nama tugasnya dulu.");
    return;
  }

  let li = document.createElement("li");

  // Kita pasang Class Tailwind di sini (Grid, Border, Padding, dll)
  li.className =
    "grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 bg-white border border-gray-200 p-3 rounded shadow-sm items-center hover:bg-gray-50 transition-colors group";

  li.innerHTML = `
        <div class="col-span-1 md:col-span-6 flex items-center gap-3">
            <div class="w-4 h-4 border-2 border-gray-300 rounded-full shrink-0 status-indicator transition-colors"></div>
            <span class="text-gray-800 font-medium task-text break-words w-full text-sm">${inputBox.value}</span>
        </div>

        <div class="col-span-1 md:col-span-3 text-sm text-gray-500 pl-7 md:pl-0">
            ${dateBox.value ? dateBox.value : "-"}
        </div>

        <div class="col-span-1 md:col-span-2 flex md:justify-center pl-7 md:pl-0">
             <span class="status-badge bg-gray-100 text-gray-600 text-xs font-semibold px-2.5 py-1 rounded border border-gray-200">
                Pending
             </span>
        </div>

        <div class="col-span-1 md:col-span-1 flex md:justify-center absolute top-3 right-3 md:static">
            <span class="close text-gray-400 hover:text-red-600 cursor-pointer font-bold px-2 text-lg transition-colors">
                &times;
            </span>
        </div>
    `;

  listContainer.appendChild(li);
  inputBox.value = "";
  dateBox.value = "";
  checkEmpty();
}

// LOGIKA KLIK
listContainer.addEventListener(
  "click",
  function (e) {
    if (e.target.classList.contains("close")) {
      e.target.closest("li").remove();
      checkEmpty();
    } else {
      const li = e.target.closest("li");
      if (li) {
        li.classList.toggle("checked");

        const text = li.querySelector(".task-text");
        const badge = li.querySelector(".status-badge");
        const indicator = li.querySelector(".status-indicator");

        if (li.classList.contains("checked")) {
          // SELESAI
          text.classList.add("line-through", "text-gray-400");
          text.classList.remove("text-gray-800");

          // Ubah Badge jadi Hijau Soft
          badge.textContent = "Selesai";
          badge.className =
            "status-badge bg-green-100 text-green-700 border-green-200 text-xs font-semibold px-2.5 py-1 rounded border";

          // Ubah Indikator jadi Biru
          indicator.classList.remove("border-gray-300");
          indicator.classList.add("bg-blue-500", "border-blue-500");
        } else {
          // BELUM
          text.classList.remove("line-through", "text-gray-400");
          text.classList.add("text-gray-800");

          // Kembalikan Badge ke Abu-abu
          badge.textContent = "Pending";
          badge.className =
            "status-badge bg-gray-100 text-gray-600 border-gray-200 text-xs font-semibold px-2.5 py-1 rounded border";

          indicator.classList.remove("bg-blue-500", "border-blue-500");
          indicator.classList.add("border-gray-300");
        }
        filterTodo();
      }
    }
  },
  false,
);

// HAPUS SEMUA
deleteAllBtn.addEventListener("click", function () {
  if (listContainer.children.length > 0) {
    if (confirm("Yakin hapus semua tugas?")) {
      listContainer.innerHTML = "";
      checkEmpty();
    }
  } else {
    alert("Daftar tugas kosong.");
  }
});

// FILTER
filterOption.addEventListener("change", filterTodo);

function filterTodo() {
  const todos = listContainer.children;
  const filterValue = filterOption.value;

  for (let i = 0; i < todos.length; i++) {
    let todo = todos[i];
    switch (filterValue) {
      case "all":
        // Karena kita pakai d-flex/grid di tailwind, kita reset ke string kosong biar balik ke default class-nya
        todo.style.display = "";
        break;
      case "completed":
        if (todo.classList.contains("checked")) todo.style.display = "";
        else todo.style.display = "none";
        break;
      case "incomplete":
        if (!todo.classList.contains("checked")) todo.style.display = "";
        else todo.style.display = "none";
        break;
    }
  }
}

function checkEmpty() {
  if (listContainer.children.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }
}
