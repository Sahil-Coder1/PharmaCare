import { NextResponse } from 'next/server';

interface VersionResponse {
  currentversion: string;
  downloadUrl?: string;
  releaseNotes?: string;
}

const CURRENT_VERSION = '0.3.1';
const DOWNLOAD_URL =
  'https://github.com/Sahil-Coder1/PharmaCare/releases/download/v0.3.1/PharmaCare.Setup.0.3.1.exe';
const RELEASE_NOTES = [
  '⚠️ Unstable Preview Release — please back up your data before updating.',
  '1. Floating voice & text assistant ("Ask PharmaCare...") at top of POS with always-listening mode (1s pause cutoff)',
  '2. Multiple STT options: Local Whisper (offline), Groq Cloud, and Google Gemini STT',
  '3. Custom Wake Word support (e.g., "Hey Assistant", "Hey PharmaCare")',
  '4. Smart multiple-match dialog for Add & Delete with live stock, prices, expiry, rounded UI, and voice selection',
  '5. Faster English, Hindi & Hinglish command parsing and cleaner Settings UI',
  '6. Dashboard trend comparisons updated to Today vs Yesterday',
  '7. Bug fixes',
].join('\n');

export async function GET() {
  const payload: VersionResponse = {
    currentversion: CURRENT_VERSION,
    downloadUrl: DOWNLOAD_URL,
    releaseNotes: RELEASE_NOTES,
  };

  return NextResponse.json(payload, {
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}