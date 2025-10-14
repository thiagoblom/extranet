// MonoAudioPlayer.jsx (ownership correto de blob URL)
import { useEffect, useMemo, useRef, useState } from "react";

let AC = null;
function getAudioContext() {
  if (!AC) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    AC = new Ctor();
  }
  return AC;
}

const sourceByElement = new WeakMap();

export default function MonoAudioPlayer({
  src,
  autoPlay = true,
  controls = true,
  forceMono = true,
  showToggle = true,
  className,
  style,
}) {
  const audioRef = useRef(null);
  const builtRef = useRef(false);
  const nodesRef = useRef([]);
  const gainsRef = useRef({ bypass: null, mono: null });

  // URL que o componente cria (se src for Blob)
  const [ownedUrl, setOwnedUrl] = useState(null);

  // gera/limpa URL **somente quando o src for Blob**
  useEffect(() => {
    if (src instanceof Blob) {
      const u = URL.createObjectURL(src);
      setOwnedUrl(u);
      return () => {
        try { URL.revokeObjectURL(u); } catch {}
        setOwnedUrl(null);
      };
    } else {
      setOwnedUrl(null);
    }
  }, [src]);

  // fonte real a tocar:
  const playSrc = useMemo(() => {
    if (!src) return null;
    // se for Blob, usa a URL “owned”
    if (src instanceof Blob) return ownedUrl;
    // se vier string (mesmo que seja 'blob:' criada fora), NÃO revoga aqui
    return src;
  }, [src, ownedUrl]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el || builtRef.current) return;

    const ctx = getAudioContext();
    // limpa ligações antigas
    try { nodesRef.current.forEach(n => { try { n.disconnect(); } catch {} }); } catch {}
    nodesRef.current = [];

    let source = sourceByElement.get(el);
    if (!source) {
      source = ctx.createMediaElementSource(el);
      sourceByElement.set(el, source);
    }

    const bypassGain = ctx.createGain();
    bypassGain.gain.value = forceMono ? 0 : 1;

    const splitter = ctx.createChannelSplitter(2);
    const gainL = ctx.createGain(); gainL.gain.value = 0.5;
    const gainR = ctx.createGain(); gainR.gain.value = 0.5;
    const mono = ctx.createGain();
    const merger = ctx.createChannelMerger(2);
    const monoGain = ctx.createGain(); monoGain.gain.value = forceMono ? 1 : 0;

    source.connect(bypassGain).connect(ctx.destination);
    source.connect(splitter);
    splitter.connect(gainL, 0);
    splitter.connect(gainR, 1);
    gainL.connect(mono);
    gainR.connect(mono);
    mono.connect(merger, 0, 0);
    mono.connect(merger, 0, 1);
    merger.connect(monoGain).connect(ctx.destination);

    gainsRef.current = { bypass: bypassGain, mono: monoGain };
    nodesRef.current = [bypassGain, splitter, gainL, gainR, mono, merger, monoGain];
    builtRef.current = true;

    return () => {
      try { nodesRef.current.forEach(n => { try { n.disconnect(); } catch {} }); } catch {}
      nodesRef.current = [];
      gainsRef.current = { bypass: null, mono: null };
      builtRef.current = false;
    };
  }, []);

  useEffect(() => {
    const { bypass, mono } = gainsRef.current;
    if (!bypass || !mono) return;
    mono.gain.value = forceMono ? 1 : 0;
    bypass.gain.value = forceMono ? 0 : 1;
  }, [forceMono]);

  const [checked, setChecked] = useState(forceMono);
  useEffect(() => { setChecked(forceMono); }, [forceMono]);

  return (
    <div className={className} style={style}>
      <audio
        key={playSrc || 'no-src'}   // força novo <audio> quando a URL muda
        ref={audioRef}
        src={playSrc || undefined}
        controls={controls}
        autoPlay={autoPlay}
        // se algum dia usar URL externa com CORS, isso ajuda:
        crossOrigin="anonymous"
        preload="auto"
      />
      {showToggle && (
        <div style={{ marginTop: 8 }}>
          <label>
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => {
                const next = e.target.checked;
                setChecked(next);
                const { bypass, mono } = gainsRef.current;
                if (bypass && mono) {
                  mono.gain.value = next ? 1 : 0;
                  bypass.gain.value = next ? 0 : 1;
                }
              }}
            />{" "}
            Forçar mono
          </label>
        </div>
      )}
    </div>
  );
}
