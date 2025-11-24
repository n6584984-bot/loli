let ism = document.querySelectorAll(".loli")[0]
let passworld = document.querySelectorAll(".loli")[1]
let button = document.querySelector("button")
let error = document.querySelector(".error")

button.addEventListener("click", () => {
    if (ism.value === "Akobir" && passworld.value === "1234") {
        window.location.href = "index.html"
    } else {
        error.style.display = "block"
    }
})
