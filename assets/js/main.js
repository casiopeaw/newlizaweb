/* ==========================================================================
   Lizarmonia — interactions du site
   --------------------------------------------------------------------------
   Aucune dépendance, aucun traceur, aucun cookie.
   Le site reste lisible et navigable sans JavaScript (amélioration progressive).
   Les textes produits par le script existent en français et en anglais :
   la langue est lue sur l'attribut lang de la page.
   ========================================================================== */
(function () {
  "use strict";

  var TEXTES = {
    fr: {
      ouvrirMenu: "Ouvrir le menu",
      fermerMenu: "Fermer le menu",
      envoiEnCours: "Envoi en cours…",
      merciSucces: "Merci, votre message a bien été pris en compte.",
      verifierChamps:
        "Merci de vérifier les champs signalés avant d'envoyer votre message.",
      nonConnecte:
        "Le formulaire n'est pas encore connecté à une messagerie. " +
        "Merci de me contacter par téléphone ou par e-mail en attendant — " +
        "vos informations restent dans le formulaire, vous pouvez les copier.",
      envoye:
        "Merci ! Votre message a bien été envoyé. Je vous répondrai dès que possible.",
      echec:
        "L'envoi n'a pas abouti. Merci de réessayer ou de me contacter par téléphone."
    },
    en: {
      ouvrirMenu: "Open the menu",
      fermerMenu: "Close the menu",
      envoiEnCours: "Sending…",
      merciSucces: "Thank you, your message has been received.",
      verifierChamps: "Please check the highlighted fields before sending your message.",
      nonConnecte:
        "The form is not yet connected to an e-mail service. " +
        "Please contact me by phone or e-mail in the meantime — " +
        "your details stay in the form, so you can copy them.",
      envoye: "Thank you! Your message has been sent. I will reply as soon as possible.",
      echec: "Sending failed. Please try again or contact me by phone."
    }
  };

  var LANGUE =
    (document.documentElement.lang || "fr").toLowerCase().indexOf("en") === 0
      ? "en"
      : "fr";
  var T = TEXTES[LANGUE];

  /* ----------------------------------------------------------------------
     1. Menu mobile
     ---------------------------------------------------------------------- */
  var boutonMenu = document.getElementById("bouton-menu");
  var panneau = document.getElementById("menu-mobile");

  function menuEstOuvert() {
    return panneau && panneau.getAttribute("data-ouvert") === "true";
  }

  function ouvrirMenu() {
    if (!panneau || !boutonMenu) return;
    panneau.setAttribute("data-ouvert", "true");
    boutonMenu.setAttribute("aria-expanded", "true");
    var libelle = boutonMenu.querySelector(".sr-only");
    if (libelle) libelle.textContent = T.fermerMenu;
  }

  function fermerMenu(rendreFocus) {
    if (!panneau || !boutonMenu) return;
    panneau.setAttribute("data-ouvert", "false");
    boutonMenu.setAttribute("aria-expanded", "false");
    var libelle = boutonMenu.querySelector(".sr-only");
    if (libelle) libelle.textContent = T.ouvrirMenu;
    if (rendreFocus) boutonMenu.focus();
  }

  if (boutonMenu && panneau) {
    boutonMenu.addEventListener("click", function () {
      if (menuEstOuvert()) {
        fermerMenu(false);
      } else {
        ouvrirMenu();
      }
    });

    // Fermeture après un clic sur un lien du menu
    panneau.addEventListener("click", function (evenement) {
      var lien = evenement.target.closest("a");
      if (lien) fermerMenu(false);
    });

    // Fermeture avec la touche Échap
    document.addEventListener("keydown", function (evenement) {
      if (evenement.key === "Escape" && menuEstOuvert()) {
        fermerMenu(true);
      }
    });

    // Retour à la version bureau : on remet le menu à zéro
    var requeteBureau = window.matchMedia("(min-width: 56rem)");
    var surChangement = function (evenement) {
      if (evenement.matches) fermerMenu(false);
    };
    if (requeteBureau.addEventListener) {
      requeteBureau.addEventListener("change", surChangement);
    } else if (requeteBureau.addListener) {
      requeteBureau.addListener(surChangement);
    }
  }

  /* ----------------------------------------------------------------------
     2. En-tête : ombre et filet au défilement
     ---------------------------------------------------------------------- */
  var entete = document.getElementById("entete");
  if (entete) {
    var dernierEtat = null;
    var surDefilement = function () {
      var actif = window.scrollY > 12;
      if (actif !== dernierEtat) {
        entete.setAttribute("data-defile", actif ? "true" : "false");
        dernierEtat = actif;
      }
    };
    surDefilement();
    window.addEventListener("scroll", surDefilement, { passive: true });
  }

  /* ----------------------------------------------------------------------
     3. Apparition douce des contenus
     ---------------------------------------------------------------------- */
  var reduireMouvement = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  var elementsReveles = document.querySelectorAll("[data-reveal]");

  if (reduireMouvement || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(elementsReveles, function (element) {
      element.classList.add("est-visible");
    });
  } else {
    var observateur = new IntersectionObserver(
      function (entrees) {
        entrees.forEach(function (entree) {
          if (entree.isIntersecting) {
            entree.target.classList.add("est-visible");
            observateur.unobserve(entree.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    Array.prototype.forEach.call(elementsReveles, function (element) {
      // Les éléments déjà à l'écran (hero) apparaissent immédiatement.
      var rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        element.classList.add("est-visible");
      } else {
        observateur.observe(element);
      }
    });
  }

  /* ----------------------------------------------------------------------
     4. Lien de navigation actif selon la section visible
     ---------------------------------------------------------------------- */
  var liensNav = document.querySelectorAll(".nav__lien");
  var sections = [];

  Array.prototype.forEach.call(liensNav, function (lien) {
    var cible = lien.getAttribute("href");
    if (cible && cible.charAt(0) === "#") {
      var section = document.querySelector(cible);
      if (section) sections.push({ lien: lien, section: section });
    }
  });

  if (sections.length && "IntersectionObserver" in window) {
    var observateurSections = new IntersectionObserver(
      function (entrees) {
        entrees.forEach(function (entree) {
          if (!entree.isIntersecting) return;
          Array.prototype.forEach.call(liensNav, function (lien) {
            lien.removeAttribute("aria-current");
          });
          var paire = sections.filter(function (item) {
            return item.section === entree.target;
          })[0];
          if (paire) paire.lien.setAttribute("aria-current", "location");
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(function (item) {
      observateurSections.observe(item.section);
    });
  }

  /* ----------------------------------------------------------------------
     5. FAQ : une seule réponse ouverte à la fois
        (l'attribut `name` sur <details> gère cela nativement dans les
        navigateurs récents ; ceci complète pour les plus anciens.)
     ---------------------------------------------------------------------- */
  var faqItems = document.querySelectorAll(".faq__item");

  Array.prototype.forEach.call(faqItems, function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      Array.prototype.forEach.call(faqItems, function (autre) {
        if (autre !== item && autre.open) autre.open = false;
      });
    });
  });

  /* ----------------------------------------------------------------------
     6. Année du pied de page
     ---------------------------------------------------------------------- */
  var annee = document.getElementById("annee-courante");
  if (annee) annee.textContent = String(new Date().getFullYear());

  /* ----------------------------------------------------------------------
     7. Formulaire de contact
        ------------------------------------------------------------------
        Le formulaire fonctionne sans service externe : tant qu'aucun point
        d'envoi n'est configuré (attribut data-endpoint), la personne est
        invitée à utiliser le téléphone ou l'e-mail. Pour le connecter :
            <form ... data-endpoint="https://formspree.io/f/XXXXXXX">
        Voir README.md, section « Connecter le formulaire ».
     ---------------------------------------------------------------------- */
  var formulaire = document.getElementById("formulaire-contact");

  if (formulaire) {
    var statut = document.getElementById("statut-formulaire");
    var boutonEnvoi = formulaire.querySelector('button[type="submit"]');
    var pointEnvoi = (formulaire.getAttribute("data-endpoint") || "").trim();
    var messageBouton = boutonEnvoi ? boutonEnvoi.innerHTML : "";

    var regles = {
      nom: {
        test: function (valeur) {
          return valeur.trim().length >= 2;
        },
        champ: "nom"
      },
      email: {
        test: function (valeur) {
          return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(valeur.trim());
        },
        champ: "email"
      },
      message: {
        test: function (valeur) {
          return valeur.trim().length >= 10;
        },
        champ: "message"
      }
    };

    function afficherStatut(etat, texte) {
      if (!statut) return;
      statut.textContent = texte;
      statut.setAttribute("data-etat", etat);
    }

    function marquerErreur(idChamp, enErreur) {
      var champ = document.getElementById(idChamp);
      if (!champ) return;
      var conteneur = champ.closest(".champ");
      if (conteneur) conteneur.classList.toggle("champ--erreur", enErreur);
      if (enErreur) {
        champ.setAttribute("aria-invalid", "true");
      } else {
        champ.removeAttribute("aria-invalid");
      }
    }

    function valider() {
      var premierInvalide = null;

      Object.keys(regles).forEach(function (cle) {
        var regle = regles[cle];
        var champ = document.getElementById(regle.champ);
        if (!champ) return;
        var valide = regle.test(champ.value);
        marquerErreur(regle.champ, !valide);
        if (!valide && !premierInvalide) premierInvalide = champ;
      });

      var consentement = document.getElementById("consentement");
      if (consentement) {
        var okConsentement = consentement.checked;
        marquerErreur("consentement", !okConsentement);
        if (!okConsentement && !premierInvalide) premierInvalide = consentement;
      }

      return premierInvalide;
    }

    // Efface l'erreur dès que la personne corrige
    formulaire.addEventListener("input", function (evenement) {
      var champ = evenement.target;
      if (!champ || !champ.id) return;
      var conteneur = champ.closest(".champ");
      if (conteneur && conteneur.classList.contains("champ--erreur")) {
        marquerErreur(champ.id, false);
      }
    });

    formulaire.addEventListener("submit", function (evenement) {
      evenement.preventDefault();

      // Piège à robots : si le champ caché est rempli, on ignore l'envoi.
      var piege = formulaire.querySelector('[name="site-web"]');
      if (piege && piege.value.trim() !== "") {
        afficherStatut("succes", T.merciSucces);
        return;
      }

      var premierInvalide = valider();

      if (premierInvalide) {
        afficherStatut("erreur", T.verifierChamps);
        premierInvalide.focus();
        return;
      }

      if (!pointEnvoi) {
        // Aucun service d'envoi configuré : on le dit clairement.
        afficherStatut("info", T.nonConnecte);
        return;
      }

      var donnees = new FormData(formulaire);
      donnees.delete("site-web");

      if (boutonEnvoi) {
        boutonEnvoi.disabled = true;
        boutonEnvoi.textContent = T.envoiEnCours;
      }
      afficherStatut("info", T.envoiEnCours);

      fetch(pointEnvoi, {
        method: "POST",
        body: donnees,
        headers: { Accept: "application/json" }
      })
        .then(function (reponse) {
          if (!reponse.ok) throw new Error("Envoi refusé");
          formulaire.reset();
          afficherStatut("succes", T.envoye);
        })
        .catch(function () {
          afficherStatut("erreur", T.echec);
        })
        .then(function () {
          if (boutonEnvoi) {
            boutonEnvoi.disabled = false;
            boutonEnvoi.innerHTML = messageBouton;
          }
        });
    });
  }

  /* ----------------------------------------------------------------------
     8. Ouverture d'une question de FAQ depuis un lien (#faq-...)
     ---------------------------------------------------------------------- */
  if (window.location.hash && window.location.hash.indexOf("faq-") === 0) {
    var cibleFaq = document.querySelector(window.location.hash);
    if (cibleFaq) {
      var details = cibleFaq.closest("details") || cibleFaq.querySelector("details");
      if (details) details.open = true;
    }
  }
})();
