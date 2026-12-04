import { NextRequest, NextResponse } from 'next/server';

interface VersionResponse {
  currentversion: string;
  downloadUrl?: string;
  releaseNotes?: string;
}

const CURRENT_VERSION = '0.3.0';
const INSTALLER_FILENAME = 'PharmaCare Setup 0.3.0.exe';
const RELEASE_NOTES = [
  '1. Manual buy list with quantity option',
  '2. offline and online profit',
  '3. Bug Fix',
].join('\n');

export async function GET(request: NextRequest) {
  const origin = request.nextUrl.origin;

  const payload: VersionResponse = {
    currentversion: CURRENT_VERSION,
    downloadUrl: `${origin}/${encodeURIComponent(INSTALLER_FILENAME)}`,
    releaseNotes: RELEASE_NOTES,
  };

  return NextResponse.json(payload, {
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}
