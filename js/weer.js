const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");

fetch("https://api.open-meteo.com/v1/forecast?latitude=51.24&longitude=4.44&current=temperature_2m,wind_speed_10m&timezone=Europe%2FBrussels")
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            return Promise.reject(response.status);
        }
    })
    .then(data => {
        if (data.current === undefined) {
            melding.textContent = "Er is nog geen weerbericht. Kom later nog eens terug.";
            return;
        }

        melding.textContent = "";

        const kaartje = sjabloon.content.cloneNode(true);

        kaartje.querySelector('[data-veld="temperatuur"]').textContent = data.current.temperature_2m;
        kaartje.querySelector('[data-veld="wind"]').textContent = data.current.wind_speed_10m;

        lijst.append(kaartje);
    })
    .catch(fout => {
        melding.textContent = "Het weer kon niet worden geladen. Probeer het later opnieuw.";
        console.error("Fout bij het ophalen: " + fout);
    });
