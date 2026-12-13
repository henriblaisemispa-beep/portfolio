const html = document.documentElement;
const modusKnop = document.getElementById("modus-knop");
const bewaardeModus = localStorage.getItem("modus");
const toestelDonker = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (bewaardeModus === "donker" || (bewaardeModus === null && toestelDonker)) {
    html.classList.add("dark");
}

function zetKnopTekst() {
    if (html.classList.contains("dark")) {
        modusKnop.textContent = "Lichte modus";
    } else {
        modusKnop.textContent = "Donkere modus";
    }
}

zetKnopTekst();

modusKnop.addEventListener("click", () => {
    html.classList.toggle("dark");

    if (html.classList.contains("dark")) {
        localStorage.setItem("modus", "donker");
    } else {
        localStorage.setItem("modus", "licht");
    }

    zetKnopTekst();
});
