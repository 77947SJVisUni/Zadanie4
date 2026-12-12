const komunikat = document.getElementById("komunikat");
const cvKontener = document.getElementById("cv-kontener");

fetch("./cv.json")
    .then(function (odpowiedz) {
        if (!odpowiedz.ok) {
            throw new Error("Nie udało się pobrać pliku JSON");
        }
        return odpowiedz.json();
    })
    .then(function (dane) {
        // Ukrywamy napis "Ładowanie..."
        komunikat.style.display = "none";

        // Budujemy listy w HTML na podstawie danych z JSON
        let doswiadczenieHTML = "";
        dane.doswiadczenie.forEach(function (item) {
            doswiadczenieHTML += `
                <div class="pozycja">
                    <p><strong>${item.stanowisko}</strong> (${item.okres})</p>
                    <p>${item.opis}</p>
                </div>
            `;
        });

        let wyksztalcenieHTML = "<ul>";
        dane.wyksztalcenie.forEach(function (szkola) {
            wyksztalcenieHTML += `<li>${szkola}</li>`;
        });
        wyksztalcenieHTML += "</ul>";

        let umiejetnosciHTML = "<ul>";
        dane.umiejetnosci.forEach(function (umiejetnosc) {
            umiejetnosciHTML += `<li>${umiejetnosc}</li>`;
        });
        umiejetnosciHTML += "</ul>";

        // Wstawiamy całe CV na stronę
        cvKontener.innerHTML = `
            <header class="naglowek">
                <h1>${dane.imieNazwisko}</h1>
                <p>${dane.tytul}</p>
                <p>E-mail: ${dane.email}</p>
            </header>
            <main class="tresc">
                <section class="sekcja">
                    <h2>O mnie</h2>
                    <p>${dane.oMnie}</p>
                </section>
                <section class="sekcja">
                    <h2>Doświadczenie</h2>
                    ${doswiadczenieHTML}
                </section>
                <section class="sekcja">
                    <h2>Wykształcenie</h2>
                    ${wyksztalcenieHTML}
                </section>
                <section class="sekcja">
                    <h2>Umiejętności</h2>
                    ${umiejetnosciHTML}
                </section>
            </main>
            <footer class="stopka">
                <p>&copy; 2026 ${dane.imieNazwisko}</p>
            </footer>
        `;
    })
    .catch(function (blad) {
        console.error(blad);
        komunikat.textContent = "Błąd ładowania danych CV z pliku cv.json!";
        komunikat.classList.add("blad");
    });