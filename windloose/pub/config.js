// Accesso online. Finché "url" e "chiave" sono vuoti si gioca come ospite, con il salvataggio sul dispositivo.
// Le istruzioni sono in LEGGIMI.txt. Qui va SOLO la chiave pubblica (anon / publishable), mai quella segreta (service_role).
window.WLC = {
  url: 'https://oyzwtuedxronodsgaldp.supabase.co',
  chiave: 'sb_publishable_Eew_x_a1XLizSgGQfRj9oQ_meKMXDEn',   // pubblica: può stare qui, i salvataggi sono protetti dal server
  accessi: ['google', 'apple', 'facebook', 'discord', 'azure', 'twitter', 'email']  // quelli non ancora attivati nel server lo dicono da soli
};
