# Thaïlande · 18 janv. → 2 févr. 2027

Mini web app de voyage, mobile first : une carte interactive de l'itinéraire
Paris → Bangkok → Chiang Mai → Phuket → Koh Phi Phi → Railay → Bangkok → Paris.

- **Carte** : touche une étape pour zoomer dessus et ouvrir sa fiche. Pince ou molette pour zoomer, glisse pour te déplacer.
- **Catégories** : Trajets, Hôtels, À faire, Infos. Chaque élément ouvre sa propre fiche (Google Maps, recherche de billets, site…).
- **Suivi** : coche ce qui est réservé ou fait. C'est enregistré sur ton téléphone.
- **Lien direct** vers une étape : `…/#chiangmai`, `#phiphi`, `#railay`…

## Modifier le contenu

Tout est dans [`js/data.js`](js/data.js) : dates des étapes, hôtels (nom, adresse, statut),
activités, trajets et infos pratiques. Les dates par étape sont une proposition à ajuster.

## Lancer en local

```bash
python3 -m http.server 8000
```

puis ouvre http://localhost:8000.

Carte : MapLibre GL, imagerie satellite Esri World Imagery, contours Natural Earth (domaine public) en secours.
