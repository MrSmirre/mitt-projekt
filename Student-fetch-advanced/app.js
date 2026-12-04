const userList = document.getElementById("userList");
const searchInputEl = document.getElementById("searchInput");
const statusMsg = document.getElementById("statusMsg");

const API_URL = "https://jsonplaceholder.typicode.com/users";

let allUsers = [];

// 1. Hämta data från API med robust fetch och felhantering
const fetchUsers = async () => {
  // your code...
  try {
    const fetchedUrl = await fetch(API_URL);

    if (!fetchedUrl.ok) {
      throw new Error("Din url är inte ok bro");
    }

    const data = await fetchedUrl.json();
    
	allUsers = data

	renderUsers(data)

  statusMsg.style.display = "none"

  } catch (err) {
    console.error("Fetch failed " + err.message);
    throw err;
  }
};

// 2. Rendera ut användare i DOM:en
const renderUsers = (list) => {
  // your code
  if (!list.length) {
    userList.innerHTML = '<p class="user-list">No users found.</p>';
    return;
  }

  const cards = list
    .map(
      (user) => `
			<div class="user-card">
				<div class="user-info">
        			<h4 class="user-name">${user.name}</h4>
        			<p class="user-email">${user.email}</p>
				</div>
				<span class="user-city">${user.address.city}</span>
			</div>
		`,
    )
    .join("");

  userList.innerHTML = cards;
};

// 3. Sökfunktion i realtid med eventListener
searchInputEl.addEventListener("input", (e) => {
  // your code
  const search = e.target.value.toLowerCase()

  const filteredUsers  = allUsers.filter(user => 
	user.name.toLowerCase().includes(search)
  )
  renderUsers(filteredUsers)
});

// Starta fetch när sidan laddas
window.addEventListener("DOMContentLoaded", fetchUsers);
