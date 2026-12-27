
// Récupération des éléments HTML
const lignes = document.querySelectorAll("#modules tr");
const moyenneGenerale = document.getElementById("moyenne-generale");
const statut = document.getElementById("statut");
const compteur = document.getElementById("compteur");
const boutonReset = document.getElementById("reset");

// Fonction de calcul
function calculerMoyenne() {

    let totalPoints = 0;
    let totalCoefficients = 0;
    let modulesRenseignes = 0;

    lignes.forEach(ligne => {

        const devoir = ligne.querySelector(".devoir");
        const examen = ligne.querySelector(".examen");
        const resultat = ligne.querySelector(".resultat");

        const coef = Number(ligne.dataset.coef);

        const d = devoir.value === "" ? null : Number(devoir.value);
        const e = examen.value === "" ? null : Number(examen.value);

        // Vérification des notes
        if (
            (d !== null && (!Number.isFinite(d) || d < 0 || d > 20)) ||
            (e !== null && (!Number.isFinite(e) || e < 0 || e > 20))
        ) {
            resultat.textContent = "Erreur";
            return;
        }

        // Calcul de la moyenne du module
        if (d !== null && e !== null) {

            const moyenne = (d * 0.4) + (e * 0.6);

            resultat.textContent = moyenne.toFixed(2) + "/20";

            totalPoints += moyenne * coef;
            totalCoefficients += coef;

            modulesRenseignes++;

        } else {

            resultat.textContent = "-";
        }
    });

    // Affichage du nombre de modules renseignés
    compteur.textContent = modulesRenseignes + " / 10";

    // Calcul de la moyenne générale
    if (modulesRenseignes === 10) {

        const moyenne = totalPoints / totalCoefficients;

        moyenneGenerale.textContent = moyenne.toFixed(2) + " / 20";

        if (moyenne >= 10) {

            statut.textContent = "Moyenne supérieure ou égale à 10/20";

            statut.style.color = "#15803d";

        } else {

            statut.textContent = "Moyenne inférieure à 10/20";

            statut.style.color = "#dc2626";
        }

    } else {

        moyenneGenerale.textContent = "-- / 20";

        statut.textContent = "Renseigne les deux notes des 10 modules";

        statut.style.color = "#64748b";
    }
}

// Déclenchement automatique du calcul
document.querySelectorAll(".devoir, .examen").forEach(input => {

    input.addEventListener("input", calculerMoyenne);

});

// Réinitialisation des notes
boutonReset.addEventListener("click", () => {

    document.querySelectorAll(".devoir, .examen").forEach(input => {
        input.value = "";
    });

    calculerMoyenne();

});
