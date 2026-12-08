const adagInput = document.getElementById("adagszam");

adagInput.addEventListener("input", function () {
    const adag = adagInput.valueAsNumber;
    if (isNaN(adag) || adag < 1) {
        return;
    }

    document.getElementById("tej").textContent = String(adag / 5);
    document.getElementById("tojas").textContent = String(2 * adag);
    document.getElementById("cukor").textContent = String(adag);
});
