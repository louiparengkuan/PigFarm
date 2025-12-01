function loginAdmin() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === "admin" && pass === "12345") {
        localStorage.setItem("adminLogin", "true");
        window.location.href = "admin-dashboard.html";
    } else {
        alert("Username atau password salah!");
    }
}

function checkAdmin() {
    if (localStorage.getItem("adminLogin") !== "true") {
        alert("Akses ditolak!");
        window.location.href = "login.html";
    }
}

function logoutAdmin() {
    localStorage.removeItem("adminLogin");
    window.location.href = "index.html";
}
