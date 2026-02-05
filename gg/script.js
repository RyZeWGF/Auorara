function mostraAmore() {
    for (let i = 0; i < 10; i++) {
        creaCuore();
    }
}

function creaCuore() {
    const cuore = document.createElement("div");
    cuore.classList.add("heart");
    cuore.innerHTML = "❤️";

    cuore.style.left = Math.random() * window.innerWidth + "px";
    cuore.style.top = (window.innerHeight - 100) + "px";

    document.body.appendChild(cuore);

    setTimeout(() => {
        cuore.remove();
    }, 3000);
}
