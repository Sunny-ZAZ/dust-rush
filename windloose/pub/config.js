// Accesso online. Finché "url" e "chiave" sono vuoti si gioca come ospite, con il salvataggio sul dispositivo.
// Le istruzioni sono in LEGGIMI.txt. Qui va SOLO la chiave pubblica (anon / publishable), mai quella segreta (service_role).
window.WLC = {
  url: '',      // esempio: https://abcdefgh.supabase.co
  chiave: '',   // chiave pubblica "anon" o "publishable"
  accessi: ['google', 'apple', 'facebook', 'discord', 'azure', 'twitter', 'email']  // lascia solo quelli attivati
};
