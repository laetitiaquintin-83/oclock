// --- VARIABLES MINUTEUR ---
let minuteurInterval;
let tempsRestant = 0; // En secondes cette fois, c'est plus simple
const timerDisplay = document.getElementById('timer-display');
const minInput = document.getElementById('min-input');
const btnTimerStart = document.getElementById('btn-timer-start');




// ==========================================
// 1. GESTION DE L'HORLOGE (Temps réel)
// ==========================================
function actualiserHorloge() {
    const maintenant = new Date();

    // Heure française (UTC+1 ou +2 selon saison, Date() prend l'heure locale par défaut)
    let h = maintenant.getHours();
    let m = maintenant.getMinutes();
    let s = maintenant.getSeconds();

    // Ajout du 0 devant les chiffres seuls
    h = h < 10 ? '0' + h : h;
    m = m < 10 ? '0' + m : m;
    s = s < 10 ? '0' + s : s;

    const horlogeDiv = document.getElementById('horloge');
    if (horlogeDiv) {
        horlogeDiv.textContent = `${h}:${m}:${s}`;
    }

    verifierAlarmes(); // On vérifie les alarmes à chaque seconde
    actualiserListeAlarmes(); // On met à jour le texte "dans x temps"
}

// Lance l'horloge toutes les secondes
setInterval(actualiserHorloge, 1000);
actualiserHorloge();


// ==========================================
// 2. GESTION DU CHRONOMÈTRE
// ==========================================
let chronoInterval;
let tempsEcoule = 0;
let enMarche = false;

const chronoDisplay = document.getElementById('chrono-display');
const btnStartStop = document.getElementById('btn-start-stop');
const btnTour = document.getElementById('btn-tour');
const btnReset = document.getElementById('btn-reset');
const listeTours = document.getElementById('liste-tours');

// Fonction pour transformer les ms en 00:00:00.00
function formaterTemps(ms) {
    let h = Math.floor(ms / 3600000);
    let m = Math.floor((ms % 3600000) / 60000);
    let s = Math.floor((ms % 60000) / 1000);
    let mil = Math.floor((ms % 1000) / 10);

    return (h < 10 ? "0" + h : h) + ":" +
        (m < 10 ? "0" + m : m) + ":" +
        (s < 10 ? "0" + s : s) + "." +
        (mil < 10 ? "0" + mil : mil);
}

// Événement Marche / Arrêt
btnStartStop.addEventListener('click', () => {
    if (!enMarche) {
        // Lancer
        enMarche = true;
        btnStartStop.textContent = "Arrêt";
        btnStartStop.style.backgroundColor = "#ff4757";

        let debut = Date.now() - tempsEcoule;

        chronoInterval = setInterval(() => {
            tempsEcoule = Date.now() - debut;
            chronoDisplay.textContent = formaterTemps(tempsEcoule);
        }, 10); // Précision au centième
    } else {
        // Arrêter
        enMarche = false;
        btnStartStop.textContent = "Marche";
        btnStartStop.style.backgroundColor = "#2ed573";
        clearInterval(chronoInterval);
    }
});

// Événement Tour (Lap)
btnTour.addEventListener('click', () => {
    if (tempsEcoule > 0) {
        const li = document.createElement('li');
        const nbTours = listeTours.children.length + 1;
        li.textContent = `Tour ${nbTours} : ${formaterTemps(tempsEcoule)}`;
        listeTours.prepend(li); // Le dernier tour apparaît en haut
    }
});

// Événement Reset
btnReset.addEventListener('click', () => {
    clearInterval(chronoInterval);
    enMarche = false;
    tempsEcoule = 0;
    chronoDisplay.textContent = "00:00:00.00";
    btnStartStop.textContent = "Marche";
    btnStartStop.style.backgroundColor = "#333";
    listeTours.innerHTML = "";
});


// ==========================================
// 3. GESTION DU MINUTEUR
// ==========================================
function actualiserAffichageMinuteur() {
    let m = Math.floor(tempsRestant / 60);
    let s = tempsRestant % 60;
    timerDisplay.textContent = `${m < 10 ? '0' + m : m}:${s < 10 ? '0' + s : s}`;
}

function adjustTimer(secondes) {
    tempsRestant += secondes;
    if (tempsRestant < 0) tempsRestant = 0; // On ne descend pas sous zéro
    actualiserAffichageMinuteur();
}

// Événement Démarrer le minuteur
btnTimerStart.addEventListener('click', () => {
    // Si on a entré une valeur dans l'input, on l'utilise
    if (minInput.value > 0) {
        tempsRestant = minInput.value * 60;
        minInput.value = ""; // On vide l'input
    }

    if (tempsRestant <= 0) return alert("Veuillez choisir un temps !");

    // Si un minuteur tourne déjà, on l'arrête avant d'en lancer un nouveau
    clearInterval(minuteurInterval);

    minuteurInterval = setInterval(() => {
        tempsRestant--;
        actualiserAffichageMinuteur();

        if (tempsRestant <= 0) {
            clearInterval(minuteurInterval);
            alert("Temps écoulé ! 🔔");
        }
    }, 1000);
});


// ==========================================
// 4. GESTION DES ALARMES
// ==========================================
function verifierAlarmes() {
    const maintenant = new Date();
    const heureActuelle = `${maintenant.getHours().toString().padStart(2, '0')}:${maintenant.getMinutes().toString().padStart(2, '0')}`;

    alarmes.forEach(alarme => {
        if (alarme.heure === heureActuelle && !alarme.sonnee) {
            alarme.sonnee = true;
            alert(`⏰ ALERTE : ${alarme.message}`);
        }
    });
}

function actualiserListeAlarmes() {
    listeAlarmes.innerHTML = "";
    const maintenant = new Date();
    const minutesActuelles = (maintenant.getHours() * 60) + maintenant.getMinutes();

    alarmes.forEach((alarme) => {
        const li = document.createElement('li');

        // On sépare l'heure et la minute de l'alarme (ex: "14:30" -> 14 et 30)
        const [hAlarme, mAlarme] = alarme.heure.split(':').map(Number);
        const minutesAlarme = (hAlarme * 60) + mAlarme;

        let statut = "";

        if (alarme.sonnee) {
            statut = "<span style='color: #ff4757;'>L'heure est passée</span>";
        } else {
            let diff = minutesAlarme - minutesActuelles;

            // Si l'alarme est pour demain (heure alarme < heure actuelle)
            if (diff < 0) diff += 1440; // 1440 = nombre de minutes dans 24h

            const hRestantes = Math.floor(diff / 60);
            const mRestantes = diff % 60;

            statut = `Dans ${hRestantes > 0 ? hRestantes + "h " : ""}${mRestantes} min`;
        }

        li.innerHTML = `<strong>${alarme.heure}</strong> - ${alarme.message} <br> <small>${statut}</small>`;
        listeAlarmes.appendChild(li);
    });
}

// --- VARIABLES RÉVEIL ---
let alarmes = [];
const btnSetReveil = document.getElementById('btn-set-reveil');
const reveilTime = document.getElementById('reveil-time');
const reveilMsg = document.getElementById('reveil-msg');
const listeAlarmes = document.getElementById('liste-alarmes');
btnSetReveil.addEventListener('click', () => {
    const heure = reveilTime.value;
    const message = reveilMsg.value || "Réveil !";

    if (!heure) return alert("Choisis une heure !");

    // On ajoute l'alarme dans notre tableau
    alarmes.push({ heure, message, sonnee: false });

    // On vide les champs
    reveilTime.value = "";
    reveilMsg.value = "";

    actualiserListeAlarmes();
});