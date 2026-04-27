# RentCar

Application de réservation de véhicules avec interface utilisateur React/Vite et API REST Node.js/Express.

## Fonctionnalités

- Authentification utilisateur : inscription, connexion, gestion de session
- Gestion des véhicules : consultation, création, mise à jour, suppression (admin)
- Réservations : création, consultation des réservations propres à l'utilisateur, validation/cancellation par l'admin
- Avis sur les véhicules : ajout de commentaires et notes par les utilisateurs
- Upload d'images Cloudinary pour les véhicules
- Tableau de bord admin avec statistiques

## Stack technique

- Backend : Node.js, Express, MongoDB, Mongoose, JWT, multer, Cloudinary
- Frontend : React, Vite, Tailwind CSS, React Router, Axios

## Structure du projet

- `backend/` : serveur API
  - `controllers/` : logique métier et handlers de requêtes
  - `routes/` : définition des routes API
  - `models/` : schémas Mongoose
  - `middleware/` : authentification et upload
  - `config/` : configuration MongoDB et Cloudinary
- `frontend/` : interface utilisateur React
  - `src/pages/` : pages utilisateur et admin
  - `src/components/` : composants UI réutilisables
  - `src/context/` : gestion de l'authentification
  - `src/services/api.js` : configuration des appels API

## Installation

### Backend

1. Ouvrir un terminal dans `backend`
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Créer un fichier `.env` contenant au minimum :
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   CLOUD_NAME=your_cloudinary_cloud_name
   API_KEY=your_cloudinary_api_key
   API_SECRET=your_cloudinary_api_secret
   ```
4. Lancer le serveur :
   ```bash
   npm run dev
   ```

### Frontend

1. Ouvrir un terminal dans `frontend`
2. Installer les dépendances :
   ```bash
   npm install
   ```
3. Lancer l'application :
   ```bash
   npm run dev
   ```

## Points d'entrée principaux

### API

- `POST /api/auth/register` : créer un compte utilisateur
- `POST /api/auth/login` : connexion
- `GET /api/vehicles` : lister les véhicules
- `GET /api/vehicles/:id` : détails d'un véhicule
- `POST /api/vehicles` : ajouter un véhicule (admin)
- `PUT /api/vehicles/:id` : modifier un véhicule (admin)
- `DELETE /api/vehicles/:id` : supprimer un véhicule (admin)
- `POST /api/vehicles/:id/reviews` : ajouter un avis (utilisateur connecté)
- `POST /api/reservations` : créer une réservation
- `GET /api/reservations/my` : récupérer les réservations du compte connecté
- `PUT /api/reservations/:id/confirm` : confirmer une réservation (admin)
- `PUT /api/reservations/:id/cancel` : annuler une réservation
- `POST /api/upload` : upload d'image via Cloudinary
- `GET /api/dashboard` : statistiques admin

## Notes

- Le backend utilise `nodemon` en développement
- Le frontend est configuré avec Vite et Tailwind CSS
- Assurez-vous que MongoDB est accessible et que les informations Cloudinary sont correctes

## Contribution

1. Forkez le projet
2. Créez une branche feature : `git checkout -b feature/ma-fonctionnalite`
3. Faites vos modifications
4. Ouvrez une Pull Request
