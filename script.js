const cat = document.getElementById("cat");

function meow() {
    const meowText = document.createElement("h2");
    meowText.textContent = "MEOW!";
    meowText.classList.add("meow-popup");

    document.body.appendChild(meowText);

    setTimeout(() => {
        meowText.remove();
    }, 1500);
}

cat.addEventListener("click", meow);