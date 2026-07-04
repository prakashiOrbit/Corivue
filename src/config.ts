/**
 * App configuration + environment. In a real build these come from build-time env
 * (react-native-config / .env per environment); hardcoded here for the scaffold.
 */

// Master switch: mock data (true) vs. real platform API + BLE (false).
// Keep true until the shecan-plugin backend is live and native modules are installed
// (see SHECAN_APP_SPRINT_PLAN Sprint 8). Flipping this is the final integration step.
export const USE_MOCKS = true;

// Base URL of the iOrbit platform gateway. TODO: set per environment.
export const API_BASE_URL = 'https://api.example.iorbit-tech.com';

// Tenant / organisation slug used in `/api/{orgName}/...` routes.
export const ORG_NAME = 'default';

// All app-facing endpoints are served by the shecan-plugin (backend-for-frontend),
// which owns the cycle-inference engine and returns app-shaped DTOs.
export const SHECAN_BASE = `/api/${ORG_NAME}/shecan`;
