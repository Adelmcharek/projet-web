// Quiz : une bonne réponse vaut un point.
const quiz = document.getElementById("quiz-form");
if (quiz) {
    const bonnesReponses = [0, 1, 2, 0, 1, 2, 0, 1, 2, 0];
    const textes = ["Intelligence artificielle", "Python", "KNN", "Prédire une catégorie", "Une valeur numérique", "Perceptron multicouche", "Évaluer la capacité de généralisation d’un modèle", "SQL", "Un arbre de décision", "Proposer des éléments pertinents"];
    quiz.addEventListener("submit", function (event) {
        event.preventDefault();
        let score = 0;
        const correction = document.getElementById("correction");
        correction.textContent = "";
        for (let i = 0; i < bonnesReponses.length; i++) {
            const choix = quiz.querySelector('input[name="q' + (i + 1) + '"]:checked');
            const juste = choix && Number(choix.value) === bonnesReponses[i];
            if (juste) score++;
            const ligne = document.createElement("li");
            ligne.textContent = (juste ? "Correct : " : "Incorrect. Bonne réponse : ") + textes[i];
            ligne.className = juste ? "correct" : "incorrect";
            correction.appendChild(ligne);
        }
        document.getElementById("score").textContent = "Votre note : " + score + "/10";
        const resultat = document.getElementById("resultat");
        resultat.hidden = false;
        resultat.scrollIntoView({ behavior: "smooth" });
    });
    quiz.addEventListener("reset", function () {
        document.getElementById("resultat").hidden = true;
    });
}

// Contact : préparation d’un e-mail sans serveur PHP.
const contact = document.getElementById("contact-form");
if (contact) {
    contact.addEventListener("submit", function (event) {
        event.preventDefault();
        const nom = document.getElementById("nom").value;
        const email = document.getElementById("email").value;
        const sujet = document.getElementById("sujet").value;
        const message = document.getElementById("message").value;
        const corps = "Nom : " + nom + "\nEmail : " + email + "\n\n" + message;
        document.getElementById("contact-status").textContent = "Vérifiez votre messagerie pour envoyer le message.";
        window.location.href = "mailto:adelmcharek650@gmail.com?subject=" + encodeURIComponent(sujet) + "&body=" + encodeURIComponent(corps);
    });
}
