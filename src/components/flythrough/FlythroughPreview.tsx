'use client';
import { useEffect, useRef } from 'react';
// @ts-ignore  plain JS module, copied next to this file
import { mount } from './flythrough.js';
import './flythrough.css';

export default function FlythroughPreview() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const destroy = mount(ref.current, {});
    return () => { try { destroy && destroy(); } catch {} };
  }, []);
  return <div ref={ref} />;
}
