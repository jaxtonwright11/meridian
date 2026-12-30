'use client';

import { useEffect, useRef } from 'react';
import s from './Home.module.css';

const SRC = '/opt/nov14/home/meet.webp';
const SET = '/opt/nov14/home/meet-sm.webp 1000w, /opt/nov14/home/meet.webp 2000w';
const SIZES = '(max-width: 1244px) 100vw, 1180px';

/**
 * One photo that starts as two pieces and slides together once: the two people were two tables
 * away, and now they are at the same one. It is the same image twice, each clipped to its side.
 * It waits for the photo to load and be on screen. Reduced motion or no script: the whole photo.
 */
export function Meet() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    const img = el?.querySelector('img');
    if (!el || !img) return;
    const go = () => el.classList.add(s.go);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      img.decode().then(go, go);
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className={s.meet} ref={box}>
      <img className={s.left} src={SRC} srcSet={SET} sizes={SIZES} width={2000} height={1019} fetchPriority="high"
        alt="An executive in a brown jacket talking with a student at Meridian’s launch" />
      <img className={s.right} src={SRC} srcSet={SET} sizes={SIZES} width={2000} height={1019} alt="" />
    </div>
  );
}
