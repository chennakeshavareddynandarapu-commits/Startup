# HALPER — Global Innovation Support

HALPER is a full-stack web application designed to empower hackers, tech founders, and researchers worldwide with logistical, hardware, housing, transit, and mentorship support.

## Features

The platform is organized around **5 Core Support Pillars**:

1. **Transport**: Estimate flight stipends, event cabs, and train passes.
2. **Accommodation**: Browse and apply for housing and stay passes.
3. **Hardware Kits**: Request development kits (e.g., Raspberry Pi 5, NVIDIA Jetson Orin Nano, Meta Quest 3, Arduino GIGA R1, LiDAR/Drone packages) via an interactive Kit Cart.
4. **Mentorship**: Connect with technical and startup mentors.
5. **Global Hackathons**: Discover and apply for hackathon grants.

Additional features:
- **Innovation Passport**: Track approved grants, dispatched hardware kits, and active passes.
- **Offline Fallback**: The frontend gracefully falls back to local state if the backend API is unreachable.

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript, Font Awesome 6
- **Backend**: Node.js, Express (`express`, `cors`)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- npm

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```
   The server runs on `http://localhost:5000` by default (or the `PORT` environment variable if set).

3. Open your browser and navigate to `http://localhost:5000`.

## Project Structure

```
.
├── assets/             # Logo and hero images
├── app.js              # Frontend interactive logic & API integration
├── index.html          # Main application HTML
├── package.json        # Project metadata and dependencies
├── server.js           # Express backend server & in-memory API
└── styles.css          # Application styling
```

## API Endpoints

- `GET /api/health` — Server health check and uptime
- `GET /api/passport` — Retrieve Innovation Passport items
- `POST /api/passport` — Add a new grant or pass to the Innovation Passport

## License
ISC

