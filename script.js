let password = document.getElementById("password");
let confirm = document.getElementById("confirm");
let matchresult = document.getElementById("matchresult");

function confirmMatch() {
    if (password.value === confirm.value) {
        if (password.value.length >= 8) {
            confirm.style.borderColor = "green";
            matchresult.style.color = "green";
            matchresult.innerText = "Passwords match."
            return;
        }
    }
    confirm.style.borderColor = "rgb(255, 0, 0)";
    matchresult.style.color = "red";
    if (password.value.length >= 8 || !(password.value === confirm.value)) {
        matchresult.innerText = "Passwords don't match"
    } else {
        matchresult.innerText = "Minimum length: 8"
    }

}

password.addEventListener('input', function () {
    confirmMatch();
});
confirm.addEventListener('input', function () {
    confirmMatch();
});