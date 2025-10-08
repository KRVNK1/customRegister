const users = JSON.parse(localStorage.getItem("users")) || [];
const currentUserEmail = sessionStorage.getItem("currentUserEmail");
const currentUser = users.find(user => user.email === currentUserEmail);

const userEmail = document.querySelector("#user-email")
const userName = document.querySelector("#user-name")

const btnLogout = document.querySelector(".btn-logout");

console.log(users)
console.log(currentUser)

if (!currentUser) {
    window.location.href = "/login.html"
}

userEmail.innerHTML = currentUserEmail
userName.innerHTML = currentUser.name

btnLogout.addEventListener("click", () => {
    sessionStorage.removeItem("currentUserEmail");
    window.location.href = "/login.html"
})