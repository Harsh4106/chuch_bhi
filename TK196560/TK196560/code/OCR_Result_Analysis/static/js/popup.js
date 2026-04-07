
document.addEventListener("DOMContentLoaded", function() {
    var loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
    var registerModal = new bootstrap.Modal(document.getElementById('registerModal'));

    // Open Register from Login
    document.getElementById("openRegister").addEventListener("click", function(e) {
        e.preventDefault();
        loginModal.hide();
        setTimeout(() => registerModal.show(), 400); // small delay for smooth transition
    });

    // Open Login from Register
    document.getElementById("openLogin").addEventListener("click", function(e) {
        e.preventDefault();
        registerModal.hide();
        setTimeout(() => loginModal.show(), 400);
    });
});

