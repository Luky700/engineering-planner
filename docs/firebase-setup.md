# Firebase Setup

## Project configuration

Create a Firebase web app and add these values to `.env.local`:

```bash
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

Restart the Vite dev server after changing environment variables.

## Firestore structure

Use one top-level collection:

```text
components/{componentId}
```

Each component document should match `src/database/schema.ts`. Use the component id as the Firestore document id.
The app currently reads `components` ordered by `name`.

Example document id: `mot-nema17-42-40`

```json
{
  "id": "mot-nema17-42-40",
  "name": "NEMA 17 Stepper Motor 42-40",
  "category": "Motor",
  "manufacturer": "StepperOnline",
  "price": 12.99,
  "purchaseUrl": "https://www.omc-stepperonline.com/nema-17",
  "specs": {
    "voltage": 12,
    "current": 1.5,
    "power": 18,
    "rpm": 3000,
    "torque": 45,
    "mountingType": "NEMA 17",
    "shaftDiameter": 5,
    "bodyLength": 40,
    "weight": 280
  }
}
```

The local seed catalog is in `src/data/seed-components.json`. Copy those documents into Firestore to preserve the
current demo catalog, then add more real components with the same shape.

## Development rules

For local development before auth exists, use read-only public access to the component catalog:

```text
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /components/{componentId} {
      allow read: if true;
      allow write: if false;
    }
  }
}
```

Projects are still stored in browser `localStorage` for now, so refresh persistence works locally without requiring
Firebase Auth. Move projects to Firestore after auth/user ownership is designed.
