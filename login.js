const loginBtn = document.getElementById('loginBtn');

loginBtn.addEventListener('click', () => {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    const users = JSON.parse(localStorage.getItem('users') || "[]");
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        alert(`Welcome, ${user.name}!`);
        window.location.href = "index.html";
    } else {
        alert("Invalid email or password!");
    }
});
