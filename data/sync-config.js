/* Synchronisation entre appareils : adresse du projet Supabase et clé PUBLIQUE (« publishable » ou « anon »),
   faite pour être visible dans le site. Ne mets JAMAIS ici la clé « secret » ou « service_role ».
   Tant que les deux valeurs sont vides, la synchronisation n'apparaît pas dans l'app. Installation : scripts/sync.sql */
window.SCOOP_SYNC = { url: '', key: '' };
