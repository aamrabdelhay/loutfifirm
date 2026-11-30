// app/preview/flythrough/page.tsx  (NEW file. Does not touch any existing page.)
import { notFound } from 'next/navigation';
import FlythroughPreview from '@/components/flythrough/FlythroughPreview';

export const metadata = { title: 'معاينة | أ.د/ حسام لطفي', robots: { index: false, follow: false } };

export default function Page() {
  // Feature flag. Unset or anything other than "1" => this route 404s, site unchanged.
  if (process.env.NEXT_PUBLIC_FLYTHROUGH_PREVIEW !== '1') notFound();
  return <FlythroughPreview />;
}
