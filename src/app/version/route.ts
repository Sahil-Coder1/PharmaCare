import { NextRequest, NextResponse } from 'next/server';

interface VersionResponse {
  currentversion: string;
  downloadUrl?: string;
  releaseNotes?: string;
}

const CURRENT_VERSION = '0.2.5';
const INSTALLER_FILENAME = 'PharmaCare Setup 0.2.5.exe';
const RELEASE_NOTES = 'Bug fixes including NaN resolution in Sales insight.';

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
