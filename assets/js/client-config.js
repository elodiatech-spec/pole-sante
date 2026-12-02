/* ==========================================================================
   Configuration de la pharmacie cliente  —  le SEUL fichier à modifier
   pour personnaliser le site d'une autre pharmacie.
   Le logo « Pôle Santé » reste affiché pour tous les clients (non configurable).
   Un champ laissé vide ("" ou []) est simplement masqué sur le site.
   ========================================================================== */
window.POLE_SANTE_CLIENT = {
  name:    "Pharmacie du Marigot",
  city:    "Le Marigot, Martinique",
  pharmacist: "Sébastien Narèce",   // pharmacien titulaire
  logo:    "assets/img/logo-client.png",
  logoAlt: "Pharmacie du Marigot",
  photo:   "assets/img/facade-client.jpg",
  photoAlt:"La façade de la Pharmacie du Marigot",

  /* Coordonnées affichées aux patients — à compléter avec les informations réelles */
  phone:   "",          // téléphone de la pharmacie (à compléter)
  email:   "",          // courriel de la pharmacie, si elle souhaite l'afficher
  address: "68 Rue Principale, 97225 Le Marigot",
  hours:   [],          // ex. ["Lundi au vendredi : 8h – 18h", "Samedi : 8h – 13h"]
  rdvUrl:  "",          // lien de prise de rendez-vous en ligne, si la pharmacie en a un

  /* Couleur des boutons (hex). Laisser vide pour la couleur par défaut. */
  accent:  ""
};
