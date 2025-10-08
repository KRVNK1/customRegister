const form = document.querySelector(".form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const errorMessage = document.querySelector("#login-message");

const users = JSON.parse(localStorage.getItem("users")) || [];

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = users.find(user => user.email === emailInput.value && user.password === passwordInput.value)
    if (user) {
        sessionStorage.setItem("currentUserEmail", emailInput.value);
        errorMessage.style.display = "block"
        errorMessage.style.color = 'green';
        errorMessage.innerText = "Авторизация прошла успешно!"
        sessionStorage.getItem("currentUserEmail")
        setTimeout(() => {
            window.location.href = "views/profile.html"
        }, 2000);
    } else {
        errorMessage.style.display = "block"
        errorMessage.innerText = "Неправильная почта или пароль"
        setTimeout(() => {
            errorMessage.style.display = "none"
        }, 5000);
        return;
    }
})