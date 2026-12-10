# DovSofTech — Site vitrine

Site vitrine de l'entreprise informatique **DovSofTech** (clients dans le monde entier, site en français et en anglais).
Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion.

## Lancer le projet en développement

```bash
cd dovsoftech
npm install
npm run dev
```

Ouvrez http://localhost:3000.

Build de production :

```bash
npm run build
npm start
```

## Configurer l'envoi d'e-mails (formulaire de contact)

Le formulaire envoie un e-mail à **dovsoftech@gmail.com** via SMTP (Nodemailer).
Toutes les clés sont dans des variables d'environnement, jamais dans le code.

1. Copiez le fichier d'exemple :

   ```bash
   cp .env.example .env
   ```

2. Avec **Gmail** (recommandé pour démarrer) :
   - Activez la validation en deux étapes sur le compte Google.
   - Créez un « mot de passe d'application » sur
     https://myaccount.google.com/apppasswords
   - Renseignez `.env` :

     ```
     SMTP_HOST=smtp.gmail.com
     SMTP_PORT=465
     SMTP_SECURE=true
     SMTP_USER=dovsoftech@gmail.com
     SMTP_PASS=le_mot_de_passe_application_généré
     CONTACT_TO=dovsoftech@gmail.com
     ```

3. Redémarrez `npm run dev` (les variables sont lues au démarrage).

Sans configuration SMTP, le formulaire renvoie un message d'erreur propre et
redirige vers WhatsApp. L'API est protégée contre le spam : champ « honeypot »
invisible + délai minimum de 3 secondes avant l'envoi.

> Alternative sans SMTP : remplacez le transporteur Nodemailer dans
> `src/app/api/contact/route.ts` par un service d'e-mail transactionnel
> (Resend, Brevo…) en conservant les clés dans les variables d'environnement.

## Contenus à compléter

Aucun client, témoignage, chiffre ou membre d'équipe n'a été inventé. Les
emplacements sont marqués « à compléter » :

- `src/lib/content.ts` → tableau `projects` (réalisations réelles, titre et
  résumé en français ET en anglais). Tant qu'il est vide, la page
  « Réalisations » reste hors du menu, hors du sitemap et non indexée ; dès
  qu'il contient un projet, elle apparaît automatiquement.
- `src/lib/site.ts` → coordonnées, URL publique, date de mise à jour.
- Textes du site : `src/lib/i18n/fr.ts` (français) et `src/lib/i18n/en.ts`
  (anglais). Les deux fichiers ont la même structure : TypeScript signale
  toute traduction oubliée.
- Articles du blog : `src/lib/blog.ts` (un article = un bloc avec son texte
  en français et en anglais).

## Langues et thème

- Le site est servi sous `/fr` et `/en`. Le fichier `src/proxy.ts` redirige
  `/` vers la langue du visiteur (cookie, puis langue du navigateur, sinon
  français). Pour ajouter une langue : l'ajouter dans `src/lib/i18n/config.ts`,
  créer son dictionnaire et ses articles.
- Thème clair / sombre : suit le système par défaut, le choix du visiteur est
  mémorisé (bouton lune / soleil dans l'en-tête).

## Mettre le site en ligne

1. **Build** : `npm run build` (doit réussir sans erreur).
2. Choisissez un hébergeur Node.js :
   - **Vercel** (recommandé, gratuit) : poussez le code sur GitHub puis
     importez le dépôt sur vercel.com. Ajoutez les variables SMTP dans
     *Project → Settings → Environment Variables*.
   - **VPS / serveur local** : `npm run build && npm start` derrière Nginx
     ou Caddy (proxy inverse sur le port 3000).
3. **Domaine** : pointez votre domaine (ex. `dovsoftech.com`) vers
   l'hébergeur, puis définissez `NEXT_PUBLIC_SITE_URL=https://dovsoftech.com`
   pour que le sitemap et Open Graph utilisent la bonne URL.
4. **Vérifier** : formulaire (message de succès + réception dans la boîte
   Gmail), sitemap sur `/sitemap.xml`, robots sur `/robots.txt`, mode sombre,
   navigation mobile, liens tel/WhatsApp/e-mail.
# Dovsoftech
# Dovsoftech
