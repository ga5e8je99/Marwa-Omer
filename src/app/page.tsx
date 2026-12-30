'use client';

import dynamic from 'next/dynamic';

const App = dynamic(() => import('../App').then((mod) => mod.App), {
  ssr: false,
  loading: () => <div className="min-h-screen w-full bg-[#faf6ee]" />,
});

export default function Page() {
  return <App />;
}
