const form = document.querySelector(".form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const nameInput = document.querySelector("#name");
const confirmPasswordInput = document.querySelector("#confirm-password");
const errorMessage = document.querySelector("#register-message");

const users = JSON.parse(localStorage.getItem("users")) || [];

form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Проверка на пустые поля
    if (!emailInput.value || !passwordInput.value || !confirmPasswordInput.value) {
        errorMessage.style.display = 'block'
        errorMessage.innerText = "Заполните все поля"
        setTimeout(() => {
            errorMessage.style.display = "none"
        }, 5000);
        return;
    }

    // Проверка паролей
    if (passwordInput.value !== confirmPasswordInput.value) {
        errorMessage.style.display = 'block'
        errorMessage.innerText = 'Пароли не совпадают'
        return;
    }

    // Проверка на почту
    if (emailInput.value) {
        const existUserEmail = users.find(user => user.email === emailInput.value);
        if(existUserEmail) {
            errorMessage.style.display = "block";
            errorMessage.innerText = "Пользователь с таким email уже существует"
            return;
        } else {
            const user = {
                id: Date.now(), 
                email: emailInput.value,
                name: nameInput.value,
                password: passwordInput.value,
            }
            localStorage.setItem("users", JSON.stringify([...users, user]));
            sessionStorage.setItem("currentUserEmail", emailInput.value);
            errorMessage.style.display = "block"
            errorMessage.style.color = 'green';
            errorMessage.innerText = "Регистрация прошла успешно!"
            sessionStorage.getItem("currentUserEmail")
            
            setTimeout(() => {
                window.location.href = "profile.html"
            }, 2000);
        }
    }
})