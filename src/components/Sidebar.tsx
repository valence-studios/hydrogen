import React, { useState } from 'react';
import { Music, ChevronDown, ChevronRight, AlignLeft, Layers, BookOpen } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useScoreStore } from '@/features/score/scoreStore';
import { cn } from '@/lib/utils';

interface SectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function Section({ title, children, defaultOpen = true }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="mb-1">
      <button
        className="w-full flex items-center gap-1 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 hover:text-zinc-300 transition-colors"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <ChevronDown className="h-3 w-3" />
        ) : (
          <ChevronRight className="h-3 w-3" />
        )}
        {title}
      </button>
      {open && <div>{children}</div>}
    </div>
  );
}

interface TreeItemProps {
  label: string;
  icon?: React.ReactNode;
  depth?: number;
  active?: boolean;
  onClick?: () => void;
}

function TreeItem({ label, icon, depth = 0, active, onClick }: TreeItemProps) {
  return (
    <button
      className={cn(
        'w-full flex items-center gap-2 px-3 py-1 text-xs transition-colors text-left',
        'hover:bg-zinc-800 hover:text-zinc-100',
        active ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-400',
      )}
      style={{ paddingLeft: 12 + depth * 12 }}
      onClick={onClick}
    >
      {icon && <span className="shrink-0 text-zinc-500">{icon}</span>}
      <span className="truncate">{label}</span>
    </button>
  );
}

export function Sidebar() {
  const score = useScoreStore((s) => s.score);
  const [expandedParts, setExpandedParts] = useState<Set<string>>(
    new Set(score.parts.map((p) => p.id))
  );

  const togglePart = (partId: string) => {
    setExpandedParts((prev) => {
      const next = new Set(prev);
      if (next.has(partId)) {
        next.delete(partId);
      } else {
        next.add(partId);
      }
      return next;
    });
  };

  return (
    <div className="w-[220px] shrink-0 bg-zinc-900 border-r border-zinc-800 flex flex-col overflow-hidden">
      <ScrollArea className="flex-1">
        <div className="py-2">

          {/* Score Structure */}
          <Section title="Score Structure">
            {score.parts.map((part) => (
              <div key={part.id}>
                <button
                  className="w-full flex items-center gap-1.5 px-3 py-1 text-xs text-zinc-300 hover:bg-zinc-800 hover:text-zinc-100 transition-colors"
                  onClick={() => togglePart(part.id)}
                >
                  {expandedParts.has(part.id) ? (
                    <ChevronDown className="h-3 w-3 shrink-0 text-zinc-500" />
                  ) : (
                    <ChevronRight className="h-3 w-3 shrink-0 text-zinc-500" />
                  )}
                  <Music className="h-3 w-3 shrink-0 text-zinc-500" />
                  <span className="truncate font-medium">{part.name}</span>
                </button>

                {expandedParts.has(part.id) &&
                  part.staves.map((staff, idx) => (
                    <TreeItem
                      key={staff.id}
                      depth={1}
                      label={`Staff ${idx + 1} (${staff.clef === 'treble' ? 'Treble' : 'Bass'})`}
                      icon={
                        <span style={{ fontFamily: 'serif', fontSize: 12 }}>
                          {staff.clef === 'treble' ? '𝄞' : '𝄢'}
                        </span>
                      }
                    />
                  ))}
              </div>
            ))}
          </Section>

          <div className="h-px bg-zinc-800 mx-3 my-1" />

          {/* Measures */}
          <Section title="Measures">
            {score.parts[0]?.staves[0]?.measures.map((measure) => (
              <TreeItem
                key={measure.id}
                label={`Meas. ${measure.number}`}
                icon={<AlignLeft className="h-3 w-3" />}
                onClick={() => {
                  // future: scroll to measure
                }}
              />
            ))}
          </Section>

          <div className="h-px bg-zinc-800 mx-3 my-1" />

          {/* Layers (stub) */}
          <Section title="Layers" defaultOpen={false}>
            <div className="px-4 py-2 text-xs text-zinc-600 italic">
              <Layers className="h-3 w-3 inline mr-1" />
              Coming soon
            </div>
          </Section>

          <div className="h-px bg-zinc-800 mx-3 my-1" />

          {/* Pages (stub) */}
          <Section title="Pages" defaultOpen={false}>
            <div className="px-4 py-2 text-xs text-zinc-600 italic">
              <BookOpen className="h-3 w-3 inline mr-1" />
              Coming soon
            </div>
          </Section>

        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="px-3 py-2 border-t border-zinc-800">
        <p className="text-xs text-zinc-600 truncate">{score.title}</p>
      </div>
    </div>
  );
}
