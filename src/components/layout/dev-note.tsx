'use client';

import { useEffect } from 'react';
import { site } from '@/content/site';

let said = false;

/** A hello for anyone who opens the browser's developer tools. */
export function DevNote() {
  useEffect(() => {
    if (said) return;
    said = true;
    console.log(
      `%cHey, fellow developer.%c\nThe code is at ${site.github}/portfolio\nThe keyboard on the home page knows a few secret words. Start with "play".\n\nGrateful for every bug that taught me something.`,
      'font: 600 16px system-ui',
      'font: 13px system-ui',
    );
  }, []);
  return null;
}
