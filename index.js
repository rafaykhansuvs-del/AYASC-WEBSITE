const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
// NETWORK SECTION .....
const cards = document.querySelectorAll(".card");
const unified = document.querySelector(".unified");

window.addEventListener("scroll", () => {

    cards.forEach(card => {
        const pos = card.getBoundingClientRect().top;
        if(pos < window.innerHeight - 100){
            card.classList.add("active");
        }
    });

    const unifiedPos = unified.getBoundingClientRect().top;
    if(unifiedPos < window.innerHeight - 100){
        unified.classList.add("active");
    }

});





