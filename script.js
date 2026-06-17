const loader = document.getElementById("loader");
const topBtn = document.getElementById("topBtn");

topBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
const continueBtn = document.getElementById("continueBtn");

continueBtn.addEventListener("click", function() {
    loader.style.display = "none";
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        loader.style.display = "none";
    }
});