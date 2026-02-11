<div id="horloge-container">
    <h2>Horloge</h2>
    <div id="horloge">00:00:00</div>
</div>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>O'Clock - Gestion du temps</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h1>O'Clock <span>.</span></h1>

    <div class="dashboard">
        <section class="card" id="bloc-horloge">
            <h2>Horloge</h2>
            <div class="display" id="horloge">00:00:00</div>
            <p>Heure française (UTC+1)</p>
        </section>

        <section class="card" id="bloc-chrono">
    <h2>Chronomètre</h2>
    <div class="display" id="chrono-display">00:00:00.00</div>
    <div class="controls">
        <button id="btn-start-stop" style="background-color: #2ed573;">Marche</button>
        <button id="btn-tour">Tour</button>
        <button id="btn-reset">Reset</button>
    </div>
    <ul id="liste-tours"></ul>
</section>

        <section class="card" id="bloc-minuteur">
            <h2>Minuteur</h2>
            <div class="timer-input">
                <button class="arrow" onclick="adjustTimer(60)">▲</button>
                <input type="number" id="min-input" placeholder="Min" min="0">
                <button class="arrow" onclick="adjustTimer(-60)">▼</button>
            </div>
            <div class="display" id="timer-display">00:00</div>
            <div class="controls">
                <button id="btn-timer-start">Démarrer</button>
            </div>
        </section>

        <section class="card" id="bloc-reveil">
            <h2>Réveil</h2>
            <div class="reveil-form">
                <input type="time" id="reveil-time">
                <input type="text" id="reveil-msg" placeholder="Message...">
                <button id="btn-set-reveil">Ajouter</button>
            </div>
            <div id="alarmes-container">
                <h3>Mes Alarmes</h3>
                <ul id="liste-alarmes"></ul>
            </div>
        </section>
    </div>

    <script src="script.js"></script>
</body>
</html>