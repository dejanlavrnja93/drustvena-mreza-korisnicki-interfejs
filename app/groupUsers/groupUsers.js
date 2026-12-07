
let grupaId;

function initialize() {
    let parametri = new URLSearchParams(window.location.search);
    grupaId = parametri.get("id");

    if (!grupaId) {
        alert("Nije izabrana grupa.");
        return;
    }

    getGroupUsers();
    getNonGroupUsers();
}


function getGroupUsers() {
    fetch("http://localhost:5018/api/clanstva/" + grupaId)
        .then(response => {
            if (!response.ok) {
                throw new Error("Greška: " + response.status);
            }
            return response.json();
        })
        .then(function({clanovi}) {
            renderMembers(clanovi);
        })
        .catch(error => console.error(error));
}

// Dobavljanje korisnika koji nisu u grupi
function getNonGroupUsers() {
    fetch("http://localhost:5018/api/korisnici")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Greška: " + response.status);
            }
            return response.json();
        })
        .then(function({ data: sviKorisnici }) {

            fetch("http://localhost:5018/api/clanstva/" + grupaId)
                .then(function(response) {
                    if (!response.ok) {
                        throw new Error("Greška: " + response.status);
                    }
                    return response.json();
                })
                .then(function({clanovi: clanoviGrupe}) {

                    let korisniciVanGrupe = sviKorisnici.filter(function(korisnik) {
                        return !clanoviGrupe.some(function(clan) {
                            return clan.id === korisnik.id;
                        });
                    });

                    renderNonMembers(korisniciVanGrupe);
                });
        })
        .catch(function(error) {
            console.error(error);
        });
}

// Prikaz članova grupe
function renderMembers(korisnici) {
    let tbody = document.querySelector("#members-table tbody");
    tbody.innerHTML = "";

    korisnici.forEach(korisnik => {
        let red = createUserRow(korisnik);

        let akcija = document.createElement("td");
        let dugme = document.createElement("button");

        dugme.textContent = "Izbaci";

        dugme.addEventListener("click", function() {
            removeUser(korisnik.id);
        });

        akcija.appendChild(dugme);
        red.appendChild(akcija);
        tbody.appendChild(red);
    });
}

// Prikaz korisnika koji nisu članovi grupe
function renderNonMembers(korisnici) {
    let tbody = document.querySelector("#non-members-table tbody");
    tbody.innerHTML = "";

    korisnici.forEach(korisnik => {
        let red = createUserRow(korisnik);

        let akcija = document.createElement("td");
        let dugme = document.createElement("button");

        dugme.textContent = "Dodaj";

        dugme.addEventListener("click", function() {
            addUser(korisnik.id);
        });

        akcija.appendChild(dugme);
        red.appendChild(akcija);
        tbody.appendChild(red);
    });
}

// Kreiranje reda sa podacima korisnika
function createUserRow(korisnik) {
    let red = document.createElement("tr");

    let korisnickoIme = document.createElement("td");
    korisnickoIme.textContent = korisnik.korisnickoIme;

    let ime = document.createElement("td");
    ime.textContent = korisnik.ime;

    let prezime = document.createElement("td");
    prezime.textContent = korisnik.prezime;

    let datumRodjenja = document.createElement("td");
    datumRodjenja.textContent = korisnik.datumRodjenja;

    red.appendChild(korisnickoIme);
    red.appendChild(ime);
    red.appendChild(prezime);
    red.appendChild(datumRodjenja);

    return red;
}

// Dodavanje korisnika u grupu
function addUser(korisnikId) {
    fetch("http://localhost:5018/api/clanstva/" +
        grupaId + "/korisnici/" + korisnikId, {
            method: "PUT"
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Greška: " + response.status);
            }

            getGroupUsers();
            getNonGroupUsers();
        })
        .catch(error => {
            console.error(error);
            alert("Greška prilikom dodavanja korisnika.");
        });
}

// Uklanjanje korisnika iz grupe
function removeUser(korisnikId) {
    fetch("http://localhost:5018/api/clanstva/" +
        grupaId + "/korisnici/" + korisnikId, {
            method: "DELETE"
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Greška: " + response.status);
            }

            getGroupUsers();
            getNonGroupUsers();
        })
        .catch(error => {
            console.error(error);
            alert("Greška prilikom uklanjanja korisnika.");
        });
}

document.addEventListener("DOMContentLoaded", initialize);
