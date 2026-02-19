// index.js
import { fetchUsers } from "./api.js";
import { getActiveUsers, getAverageAge } from "./utils.js";

const userList = document.getElementById("userList");
const averageAgeEl = document.getElementById("averageAge");
const addUserBtn = document.getElementById("addUserBtn");

let allUsers = [];

// render users to UI
const renderUsers = (users) => {
  userList.innerHTML = "";

  users.map(({ name, age }) => {
    const li = document.createElement("li");
    li.textContent = `${name} (${age})`;
    userList.appendChild(li);
  });
};

// update UI
const updateUI = () => {
  const activeUsers = getActiveUsers(allUsers);
  renderUsers(activeUsers);
  averageAgeEl.textContent = getAverageAge(activeUsers);
};

// main app start
const init = async () => {
  allUsers = await fetchUsers();
  updateUI();
};

// add new user (spread operator)
addUserBtn.addEventListener("click", () => {
  const newUser = {
    id: allUsers.length + 1,
    name: "New User",
    age: Math.floor(Math.random() * 20) + 20,
    active: true
  };

  allUsers = [...allUsers, newUser];
  updateUI();
});

init();
