# Jakhmata Motor Driving School

A responsive, creative-premium driving school website built with React, Vite, Tailwind CSS, Framer Motion and Lucide React.

## Run locally

1. Install Node.js (LTS).
2. Extract this project.
3. Open the project folder in VS Code.
4. Open Terminal and run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Before publishing

Replace the demo contact number and sample content in `src/App.jsx`:
- `WHATSAPP_NUMBER` — use the school's WhatsApp number with country code, digits only (e.g. 919876543210).
- `PHONE_DISPLAY` — public phone display.
- Confirm which courses are actually offered.
- Add real school, instructor and vehicle photographs.
- Replace sample review cards with genuine reviews and get permission before publishing student photos.
- Confirm fees, timings, lesson duration and any licence-related claims with the school.

The enquiry form currently opens WhatsApp with the student's details. It does not store student information in a database.

## Design system

- Warm Ivory: `#F7F5EC`
- Electric Cobalt: `#3155E7`
- Tangerine: `#FF754F`
- Soft Periwinkle: `#DCE4FF`
- Graphite Ink: `#202633`

The external Unsplash images and Google Fonts require an internet connection.


## Troubleshooting

If Vite still reports a missing Lucide export after updating, stop the dev server (`Ctrl+C`) and restart it with:

```bash
npm run dev -- --force
```

The project uses `CarFront` for the car/steering visual; `SteeringWheel` is not exported by the installed `lucide-react` version. A custom SVG favicon is included in `public/favicon.svg`.
