let form = document.getElementById("form");
let taskbox = document.getElementById("task");
let btn = document.getElementById("btn2");
let label = document.getElementById("label");
let pop = document.getElementById("pop");

let storetask = [];
let getindex;

// Render tasks
let HTMLRender = (storetask) => {
  taskbox.innerHTML = "";
  storetask.map((value, index) => {
    taskbox.innerHTML += `
      <div class="task flex">
        <div class="text">${value}</div>
        <div class="icon">
          <!-- Edit Icon -->
          <svg onclick="editvalue(${index})" xmlns="http://www.w3.org/2000/svg" fill="none"
            viewBox="0 0 24 24" stroke="currentColor" width="20" height="20" style="cursor:pointer">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
          <!-- Delete Icon -->
          <svg onclick="deletetask(${index})" xmlns="http://www.w3.org/2000/svg" fill="none"
            viewBox="0 0 24 24" stroke="red" width="20" height="20" style="cursor:pointer">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M19 7L5 7M10 11v6M14 11v6M5 7l1-2h12l1 2m-2 0v10a2 2 0 01-2 2H9a2 2 0 01-2-2V7h10z"/>
          </svg>
        </div>
      </div>
    `;
  });
};

// Edit task
function editvalue(index) {
  label.style.display = "block";
  getindex = index;
  pop.value = storetask[index];
}

// Save edited task
btn.addEventListener("click", () => {
  let getnewvalue = pop.value;
  if (getnewvalue.trim() !== "") {
    storetask[getindex] = getnewvalue;
    HTMLRender(storetask);
    label.style.display = "none";
  } else {
    alert("Please enter a value before saving.");
  }
});

// Delete task
function deletetask(index) {
  storetask.splice(index, 1);
  HTMLRender(storetask);
}

// Add new task
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let uservalue = document.getElementById("input").value;
  if (!uservalue.trim()) {
    alert("Required field is missing!");
  } else {
    storetask.push(uservalue);
    HTMLRender(storetask);
  }
  form.reset();
});
