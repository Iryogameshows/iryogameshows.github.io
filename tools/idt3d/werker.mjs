/* Schnitzbank in einem eigenen Thread: bekommt { id, fig, was, s }, gibt das Netz zurück. */
import { schnitze } from './figur.mjs';
self.onmessage = e => { const { id, fig, was, s } = e.data; try { const n = schnitze(fig, was, s); self.postMessage({ id, n }, n ? Object.values(n).map(a => a.buffer) : []); } catch (f) { self.postMessage({ id, fehler: String(f && f.stack || f) }); } };
