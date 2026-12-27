import { useEffect, useState, useSyncExternalStore } from 'react';
import { fromUnitL, fromUnitW, toUnitL, toUnitW } from '../../shared/calc';
import { n1 } from '../../shared/dates';
import { useFull } from './store';
const read = () => { const h = location.hash.slice(1); return /^[a-z0-9~_-]+$/i.test(h) ? h : 'hoje'; };
export const useRoute = () => useSyncExternalStore((f) => { addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, read);
export const go = (r: string) => { if (read() === r) scrollTo({ top: 0 }); else location.hash = r; };
export function useUnits() { const u = useFull().profile.units; return { wu: u.weight, lu: u.length, w: (kg: number, d = 1) => `${n1(toUnitW(kg, u.weight), d)} ${u.weight}`, wn: (kg: number) => toUnitW(kg, u.weight), wf: (v: number) => fromUnitW(v, u.weight), ln: (cm: number) => toUnitL(cm, u.length), lf: (v: number) => fromUnitL(v, u.length), l: (cm: number, d = 1) => `${n1(toUnitL(cm, u.length), d)} ${u.length}` }; }
export function useNow(ms: number, on = true) { const [n, s] = useState(Date.now()); useEffect(() => { if (!on) return; s(Date.now()); const i = setInterval(() => s(Date.now()), ms); return () => clearInterval(i); }, [ms, on]); return n; }
/** Preferência de um aparelho só (aba aberta, rascunho): nunca guarda dado que precise durar. */
export function useKeep<T>(k: string, init: T): [T, (v: T) => void] { const [v, s] = useState<T>(() => { try { const x = localStorage.getItem('vyva:' + k); return x ? JSON.parse(x) : init; } catch { return init; } }); return [v, (x) => { s(x); try { localStorage.setItem('vyva:' + k, JSON.stringify(x)); } catch { /* sem armazenamento */ } }]; }
let ac: AudioContext | null = null;
export const armSound = () => { try { ac ??= new AudioContext(); void ac.resume(); } catch { /* sem áudio */ } };
export const beep = () => { try { navigator.vibrate?.([180, 90, 180]); if (!ac) return; [0, 0.2, 0.4].forEach((t, i) => { const o = ac!.createOscillator(), g = ac!.createGain(); o.frequency.value = i === 2 ? 1175 : 880; g.gain.setValueAtTime(0.0001, ac!.currentTime + t); g.gain.exponentialRampToValueAtTime(0.25, ac!.currentTime + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, ac!.currentTime + t + 0.17); o.connect(g).connect(ac!.destination); o.start(ac!.currentTime + t); o.stop(ac!.currentTime + t + 0.18); }); } catch { /* sem áudio */ } };
