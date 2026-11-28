# Procedures Page Package

## Files
- `src/Pages/Procedures/Procedures.jsx`
- `src/Pages/Procedures/Procedures.css`
- `public/images/procedures/` contains 16 generated image assets.

## Dependencies
This page uses `react-router-dom`, `framer-motion`, and `lucide-react`. Install if missing:

```bash
npm install react-router-dom framer-motion lucide-react
```

## Add route in your existing App.jsx

```jsx
import Procedures from "./Pages/Procedures/Procedures";

// Inside your existing Routes:
<Route path="/procedures" element={<Procedures />} />
```

Do not add another Navbar inside Procedures.jsx. It is intended to render inside your existing site layout.

## Navbar link
Set the existing Procedures navigation item to `/procedures`.

## Image note
All 16 images are AI generated illustrative assets, not verified clinical photographs or surgical instructions. Have the clinician review medical visuals and wording before publishing.
