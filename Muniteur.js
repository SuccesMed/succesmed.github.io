let examTimerInterval = null;
let tempsRestantSecondes = 60 * 60; // 60 minutes = 3600 secondes

function demarrerMinuteurExamen() {
  // Réinitialiser à 60 minutes (3600 secondes)
  clearInterval(examTimerInterval);
  tempsRestantSecondes = 60 * 60;
  mettreAJourAffichageMinuteur();

  examTimerInterval = setInterval(() => {
    tempsRestantSecondes--;
    mettreAJourAffichageMinuteur();

    // Alerte visuelle quand il reste moins de 5 minutes
    if (tempsRestantSecondes === 300) {
      document.getElementById('exam-timer-display').style.color = '#f87171';
    }

    // Quand les 60 minutes sont écoulées
    if (tempsRestantSecondes <= 0) {
      clearInterval(examTimerInterval);
      terminerExamenAutomatiquement();
    }
  }, 1000);
}

function mettreAJourAffichageMinuteur() {
  const minutes = Math.floor(tempsRestantSecondes / 60);
  const secondes = tempsRestantSecondes % 60;
  const affichage = `${String(minutes).padStart(2, '0')}:${String(secondes).padStart(2, '0')}`;
  
  const timerEl = document.getElementById('exam-timer-display');
  if (timerEl) timerEl.textContent = affichage;
}

function arreterMinuteurExamen() {
  clearInterval(examTimerInterval);
}

function terminerExamenAutomatiquement() {
  // 1. Calcul du score sur 50
  // Remplace 'calculerBonnesReponses()' et 'totalQuestions' par tes propres variables d'examen
  const bonnesReponses = calculerBonnesReponses(); 
  const totalQuestions = 50; // Si l'examen contient 50 questions (sinon : Math.round((bonnesReponses / totalQuestions) * 50))
  const scoreSur50 = Math.round((bonnesReponses / totalQuestions) * 50);

  // 2. Déclarer la fin du temps et le score sur 50 à l'étudiant
  alert(`⏰ Le temps est fini (60 min écoulées) !\n\nVotre score final est de : ${scoreSur50} / 50`);

  // 3. Appeler ta fonction existante qui bloque les réponses et enregistre les points dans Supabase
  validerEtEnregistrerExamen(scoreSur50);
}