import { buildIcs } from '@/lib/calendar';
import { wedding } from '@/lib/wedding';

export const dynamic = 'force-static';

export function GET() {
  return new Response(buildIcs(), {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="${wedding.calendarFileName}"`,
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
