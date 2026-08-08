# Component Model

Components live in the Firestore `components` collection. Each document should use the component `id` as the
document id and also store that same `id` field in the document body so exported/imported data stays portable.

Common fields:
- `id`: stable slug, e.g. `mot-nema17-42-40`
- `name`
- `category`: one of `Motor`, `Motor Driver`, `Bearing`, `LED/Lamp`, `Power Supply`, `Sensor`, `Fastener`
- `manufacturer`
- `price`: number, USD for now
- `purchaseUrl`
- `imageUrl`: optional
- `description`: optional
- `specs`: category-specific object

Do not store `undefined` values in Firestore. Leave optional fields out when they do not apply.

## LED Lamp

Properties:
- name
- manufacturer
- model number
- voltage
- current
- power
- color temperature
- brightness
- dimensions
- connector type
- datasheet URL
