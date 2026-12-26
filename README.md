# ECHOES OF EARTH — Autonomous YouTube Agent

A starter scaffold for planning and managing the ECHOES OF EARTH YouTube workflow.

## Channel rules
- Premium hand-drawn 2D anime look; no 3D characters or environments.
- Silent visual storytelling by default: no dialogue, narration, singing, or background music.
- Natural environmental ASMR only.
- Sequential continuity, strong visual hooks, memorable endings, and respectful depictions of cultures and nature.
- Default short format: 16 connected scenes × 8 seconds = 128 seconds.

## Current implementation
- Gemini-powered structured episode draft generation.
- Express API with health and draft endpoints.
- Zod validation for exactly 16 sequential scenes.
- Firestore persistence adapter scaffold.

## Not production-ready
This starter does not yet generate Veo assets, upload media to Cloud Storage, render videos with FFmpeg, schedule jobs, deploy itself, or publish to YouTube. Those integrations require implementation, credentials, testing, and Google Cloud configuration.

Public YouTube publishing must remain disabled until an authenticated owner-approval workflow is implemented and tested.

## Setup
1. Install Node.js 22 or newer.
2. Copy `.env.example` to `.env` and fill in the Gemini settings.
3. Run `npm install`.
4. Run `npm run dev`.
5. Check `GET /health`.
6. Send `POST /api/episodes/draft` with JSON: `{"topic":"A monsoon morning in a mountain village"}`.

Set `GEMINI_MODEL` to a model identifier currently available to your Gemini API project. Do not assume a model ID without checking current availability.

## Security
Never commit `.env`, API keys, OAuth secrets, access tokens, refresh tokens, or service-account keys. Use Secret Manager in production.
