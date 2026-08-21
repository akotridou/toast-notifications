const toasts = document.querySelector(".toasts");
const sucbtn = document.querySelector(".successbtn");
const errbtn = document.querySelector(".errorbtn");
const invbtn = document.querySelector(".invalidbtn");

sucbtn.addEventListener("click", () => {
    const suctoast = document.createElement("div");
    suctoast.classList.add("toast");
    suctoast.innerHTML = '<span class="success-icon">✓ </span> Successfully submitted!';
    toasts.append(suctoast);

    setTimeout(() => {
    suctoast.remove();
    }, 3000);

});

errbtn.addEventListener("click", () => {
    const errtoast = document.createElement("div");
    errtoast.classList.add("toast", "error");
    errtoast.innerHTML = '<span class="error-icon">✕ </span> Please fix the error!';
    toasts.append(errtoast);

    setTimeout(() => {
    errtoast.remove();
}, 3000);

});

invbtn.addEventListener("click", () => {
    const invtoast = document.createElement("div");
    invtoast.classList.add("toast", "invalid");
    invtoast.innerHTML = '<span class="invalid-icon">! </span> Invalid input, check again!';
    toasts.append(invtoast);

    setTimeout(() => {
    invtoast.remove();
}, 3000);

});