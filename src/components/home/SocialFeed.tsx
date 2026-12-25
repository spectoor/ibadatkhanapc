'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';

export default function SocialFeed() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <div className="powr-social-feed" id="67e24538_1768342281"></div>
      <Script src="https://www.powr.io/powr.js?platform=hostinger" strategy="lazyOnload" />
    </>
  );
}
