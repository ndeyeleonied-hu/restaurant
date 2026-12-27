/**
 * ==========================================================================
 * LE TERANGA ROYAL - SCRIPT INTERACTIF DU SITE VITRINE
 * ==========================================================================
 */

// Attente du chargement complet du DOM (Document Object Model) pour sécuriser l'exécution
document.addEventListener("DOMContentLoaded", () => {
    
    /* ==========================================================================
       1. FONCTIONNALITÉ : MENU RESPONSIVE (BURGER MOBILE)
       ========================================================================== */
    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");

    // Écouteur de clic sur le bouton burger (☰ / ✕)
    menuToggle.addEventListener("click", () => {
        mainNav.classList.toggle("active");
        
        // Changement visuel de l'icône selon l'état d'ouverture
        if (mainNav.classList.contains("active")) {
            menuToggle.textContent = "✕";
            menuToggle.setAttribute("aria-label", "Fermer le menu");
        } else {
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-label", "Ouvrir le menu");
        }
    });

    // Fermeture automatique du menu lors d'un clic sur un lien de navigation (Optimisation Mobile)
    const navLinks = document.querySelectorAll(".main-nav a");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("active");
            menuToggle.textContent = "☰";
        });
    });


    /* ==========================================================================
       2 & 3. FONCTIONNALITÉS : VALIDATION ET MESSAGE EN DYNAMIQUE DU FORMULAIRE
       ========================================================================== */
    const form = document.getElementById("booking-form");
    const formMessage = document.getElementById("form-message");

    // Interception de la soumission du formulaire de réservation
    form.addEventListener("submit", (event) => {
        // Empêche le comportement par défaut (rechargement de la page)
        event.preventDefault();

        // Récupération et nettoyage des valeurs saisies par l'utilisateur
        const nom = document.getElementById("nom").value.trim();
        const prenom = document.getElementById("prenom").value.trim();
        const email = document.getElementById("email").value.trim();
        const tel = document.getElementById("tel").value.trim();
        const convives = document.getElementById("convives").value;
        const date = document.getElementById("date").value;
        const heure = document.getElementById("heure").value;

        // Expression régulière (Regex) pour valider une adresse email standard
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // --- PHASE DE VALIDATION DES CHAMPS ---

        // Vérification des champs vides
        if (!nom || !prenom || !email || !tel || !convives || !date || !heure) {
            afficherNotification("Erreur : Veuillez remplir tous les champs obligatoires marqués d'un (*).", "error");
            return;
        }

        // Vérification du format de l'adresse email
        if (!emailRegex.test(email)) {
            afficherNotification("Erreur : L'adresse email saisie n'est pas valide.", "error");
            return;
        }

        // Vérification de la cohérence du nombre de personnes
        if (parseInt(convives) <= 0) {
            afficherNotification("Erreur : Le nombre de convives doit être d'au moins 1 personne.", "error");
            return;
        }

        // --- PHASE DE SUCCÈS (Si toutes les validations passent) ---

        // Construction du message de confirmation personnalisé
        const messageSucces = `Félicitations ${prenom} ${nom} ! Votre demande de réservation royale pour ${convives} personne(s) le ${inverserDate(date)} à ${heure} a bien été enregistrée. Un SMS de confirmation vous sera envoyé au ${tel}.`;
        
        // Affichage de la notification positive
        afficherNotification(messageSucces, "success");
        
        // Réinitialisation complète des champs du formulaire
        form.reset();
    });

    // Écouteur sur le bouton de réinitialisation pour effacer les anciens bandeaux de messages
    form.addEventListener("reset", () => {
        formMessage.className = "hidden-message";
        formMessage.textContent = "";
    });


    /* ==========================================================================
       FONCTIONS UTILITAIRES / INNER HELPERS
       ========================================================================== */

    /**
     * Gère l'injection et l'affichage des bandeaux de notification (Succès ou Erreur)
     * @param {string} message - Le texte à afficher à l'utilisateur
     * @param {string} type - Le type de notification ("success" ou "error")
     */
    function afficherNotification(message, type) {
        formMessage.textContent = message;
        
        if (type === "success") {
            formMessage.className = "hidden-message success-message";
        } else if (type === "error") {
            formMessage.className = "hidden-message error-message";
        }
        
        // Défilement fluide automatique de l'écran vers le message pour une expérience optimale
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    /**
     * Transforme une date au format natif AAAA-MM-JJ en format lisible JJ/MM/AAAA
     * @param {string} dateStr - Chaîne de date brute
     * @returns {string} Date formatée pour le public francophone
     */
    function inverserDate(dateStr) {
        const parts = dateStr.split("-");
        // Si le format n'est pas celui attendu, retourne la chaîne d'origine
        if (parts.length !== 3) return dateStr;
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
     /* ==========================================================================
       4. FONCTIONNALITÉ : CHANGEMENT DE THÈME (CLAIR / SOMBRE)
       ========================================================================== */
    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;

    // Le site démarre par défaut en mode sombre (ambiance royale).
    // Un clic bascule sur le thème clair.
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
        
        // Changement de l'icône du bouton selon le thème actif


         if (body.classList.contains("light-theme")) {
            themeToggle.textContent = "☀️"; // Icône soleil pour repasser au thème clair
            themeToggle.setAttribute("aria-label", "Activer le thème clair");
            document.body.style.backgroundColor = "#121212";
            document.body.style.color = "#ffffff"
        }
          else{
            themeToggle.textContent = "🌙"; // Icône lune pour repasser au mode sombre
            themeToggle.setAttribute("aria-label", "Activer le thème sombre");
            document.body.style.backgroundColor = "#ffffff"
             document.body.style.color = "#222222"
        } 
       
    });

});