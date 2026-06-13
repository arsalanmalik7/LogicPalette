import React, { useEffect, useRef, useState } from 'react';

/**
 * A self-typing terminal. Lines stream in character-by-character to evoke a
 * live developer session. Pure React, no external deps.
 */
const SCRIPT = [
  { type: 'cmd', text: '$ lp init --stack fullstack' },
  { type: 'out', text: '> Provisioning architecture...' },
  { type: 'out', text: '> API gateway + service mesh ready' },
  { type: 'cmd', text: '$ lp deploy --env production' },
  { type: 'out', text: '> Running test suite ... 248 passed' },
  { type: 'out', text: '> Building containers ............ done' },
  { type: 'ok', text: '[ok] Deployed to 3 regions in 42s' },
  { type: 'meta', text: 'uptime 99.98%  ::  p95 latency 84ms' },
];

const lineColor = {
  cmd: 'text-slate-200',
  out: 'text-slate-400',
  ok: 'text-emerald-400',
  meta: 'text-cyan-soft',
};

const AnimatedTerminal = () => {
  const [rendered, setRendered] = useState([]);
  const [current, setCurrent] = useState('');
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (lineIdx >= SCRIPT.length) {
      // Restart loop after a pause for a living feel.
      const restart = setTimeout(() => {
        setRendered([]);
        setCurrent('');
        setLineIdx(0);
        setCharIdx(0);
      }, 3200);
      return () => clearTimeout(restart);
    }

    const line = SCRIPT[lineIdx];
    if (charIdx < line.text.length) {
      const speed = line.type === 'cmd' ? 28 : 12;
      const t = setTimeout(() => {
        setCurrent(line.text.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      }, speed);
      return () => clearTimeout(t);
    }

    const pause = setTimeout(() => {
      setRendered((r) => [...r, line]);
      setCurrent('');
      setCharIdx(0);
      setLineIdx((i) => i + 1);
    }, line.type === 'cmd' ? 380 : 220);
    return () => clearTimeout(pause);
  }, [lineIdx, charIdx]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [rendered, current]);

  const activeLine = SCRIPT[lineIdx];

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0a0e13] shadow-2xl shadow-black/40">
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.02] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-slate-500">zsh — logic-palette</span>
      </div>
      {/* Body */}
      <div
        ref={scrollRef}
        className="h-64 overflow-hidden px-4 py-4 font-mono text-[13px] leading-relaxed sm:text-sm"
      >
        {rendered.map((line, i) => (
          <div key={i} className={`whitespace-pre-wrap ${lineColor[line.type]}`}>
            {line.text}
          </div>
        ))}
        {lineIdx < SCRIPT.length && (
          <div className={`whitespace-pre-wrap ${lineColor[activeLine.type]}`}>
            {current}
            <span className="ml-0.5 inline-block h-3.5 w-1.5 -translate-y-px bg-cyan-soft align-middle animate-blink" />
          </div>
        )}
      </div>
    </div>
  );
};

export default AnimatedTerminal;
