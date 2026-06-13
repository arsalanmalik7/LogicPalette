import React, { useState } from 'react';
import { Globe, ShieldCheck, Server, Database, Boxes, Gauge } from 'lucide-react';

/**
 * Interactive system architecture diagram. Hovering a node highlights it and
 * its connecting edges, reinforcing the "engineering workspace" feel.
 */
const layers = [
  {
    id: 'edge',
    label: 'Edge',
    nodes: [{ id: 'client', icon: Globe, label: 'Client / CDN' }],
  },
  {
    id: 'gateway',
    label: 'Gateway',
    nodes: [
      { id: 'api', icon: Server, label: 'API Gateway' },
      { id: 'auth', icon: ShieldCheck, label: 'Auth' },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    nodes: [
      { id: 'svc', icon: Boxes, label: 'Microservices' },
      { id: 'queue', icon: Gauge, label: 'Event Queue' },
    ],
  },
  {
    id: 'data',
    label: 'Data',
    nodes: [
      { id: 'db', icon: Database, label: 'PostgreSQL' },
      { id: 'cache', icon: Database, label: 'Redis Cache' },
    ],
  },
];

const ArchitectureDiagram = () => {
  const [active, setActive] = useState(null);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a0e13]/80 glass">
      <div className="flex items-center justify-between border-b border-white/5 px-5 py-3.5">
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
          system_architecture.svg
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-cyan-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-soft pulse-dot" />
          live
        </span>
      </div>

      <div className="relative p-6">
        {/* vertical flow connectors between layers */}
        <div className="space-y-3">
          {layers.map((layer, li) => (
            <div key={layer.id}>
              <div className="mb-2 flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">
                  {layer.label}
                </span>
                <span className="h-px flex-1 bg-white/5" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {layer.nodes.map((node) => {
                  const Icon = node.icon;
                  const isActive = active === node.id;
                  const single = layer.nodes.length === 1;
                  return (
                    <button
                      key={node.id}
                      onMouseEnter={() => setActive(node.id)}
                      onMouseLeave={() => setActive(null)}
                      className={`group flex items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition duration-200 ${
                        single ? 'col-span-2' : ''
                      } ${
                        isActive
                          ? 'border-cyan-soft/50 bg-cyan-soft/10'
                          : 'border-white/8 bg-white/[0.03] hover:border-white/15'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border transition ${
                          isActive
                            ? 'border-cyan-soft/40 bg-cyan-soft/10 text-cyan-soft'
                            : 'border-white/10 bg-white/[0.04] text-slate-300'
                        }`}
                      >
                        <Icon className="h-4 w-4" strokeWidth={1.8} />
                      </span>
                      <span className="font-mono text-xs text-slate-300">{node.label}</span>
                    </button>
                  );
                })}
              </div>
              {/* animated connector to next layer */}
              {li < layers.length - 1 && (
                <div className="flex justify-center">
                  <svg width="24" height="22" viewBox="0 0 24 22" className="my-0.5">
                    <line
                      x1="12"
                      y1="0"
                      x2="12"
                      y2="22"
                      stroke="#3b82f6"
                      strokeWidth="1.5"
                      className="flow-line"
                      opacity="0.6"
                    />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="mt-5 border-t border-white/5 pt-4 font-mono text-[11px] leading-relaxed text-slate-500">
          // hover a node — every layer is designed for isolation, observability,
          and graceful failure.
        </p>
      </div>
    </div>
  );
};

export default ArchitectureDiagram;
