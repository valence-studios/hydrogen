import React from 'react';
import { Music, FileText, Trash2, Info } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useScoreStore, findNote, countNotes } from '@/features/score/scoreStore';
import { useEditorStore } from '@/features/editor/editorStore';
import { Duration } from '@/features/score/scoreModel';

function PropRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-1">
      <Label className="text-xs text-zinc-500 font-normal">{label}</Label>
      <span className="text-xs text-zinc-200 font-medium">{value}</span>
    </div>
  );
}

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 border-b border-zinc-800">
      {children}
    </div>
  );
}

function formatPitch(
  step: string,
  octave: number,
  alter: number
): string {
  const acc = alter === 1 ? '#' : alter === -1 ? 'b' : '';
  return `${step}${acc}${octave}`;
}

function formatDuration(d: Duration): string {
  switch (d) {
    case Duration.Whole:     return 'Whole';
    case Duration.Half:      return 'Half';
    case Duration.Quarter:   return 'Quarter';
    case Duration.Eighth:    return 'Eighth';
    case Duration.Sixteenth: return 'Sixteenth';
  }
}

export function InspectorPanel() {
  const score = useScoreStore((s) => s.score);
  const deleteNote = useScoreStore((s) => s.deleteNote);
  const selection = useEditorStore((s) => s.selection);
  const setSelection = useEditorStore((s) => s.setSelection);

  const totalMeasures = score.parts[0]?.staves[0]?.measures.length ?? 0;
  const totalNotes = countNotes(score);

  let selectedInfo: ReturnType<typeof findNote> = null;
  if (selection) {
    selectedInfo = findNote(
      score,
      selection.partId,
      selection.staffId,
      selection.measureId,
      selection.noteId
    );
  }

  const handleDeleteSelected = () => {
    if (selection) {
      deleteNote(
        selection.partId,
        selection.staffId,
        selection.measureId,
        selection.noteId
      );
      setSelection(null);
    }
  };

  return (
    <div className="w-[240px] shrink-0 bg-zinc-900 border-l border-zinc-800 flex flex-col overflow-hidden">
      <ScrollArea className="flex-1">
        <div>
          {/* Document section — always shown */}
          <SectionHeader>
            <span className="flex items-center gap-1">
              <FileText className="h-3 w-3" /> Document
            </span>
          </SectionHeader>
          <div className="px-3 py-2 space-y-0.5">
            <PropRow label="Title" value={score.title} />
            <PropRow label="Composer" value={score.composer} />
            <PropRow label="Parts" value={score.parts.length} />
            <PropRow label="Measures" value={totalMeasures} />
            <PropRow label="Notes" value={totalNotes} />
          </div>

          <div className="h-px bg-zinc-800" />

          {/* Score info */}
          <SectionHeader>
            <span className="flex items-center gap-1">
              <Info className="h-3 w-3" /> Score Info
            </span>
          </SectionHeader>
          <div className="px-3 py-2 space-y-0.5">
            <PropRow
              label="Time Signature"
              value={
                (() => {
                  const ts = score.parts[0]?.staves[0]?.measures[0]?.timeSignature;
                  return ts ? `${ts.numerator}/${ts.denominator}` : '—';
                })()
              }
            />
            <PropRow label="Key" value="C Major" />
            <PropRow label="Tempo" value="♩ = 120" />
          </div>

          <div className="h-px bg-zinc-800" />

          {/* Note/Selection section */}
          <SectionHeader>
            <span className="flex items-center gap-1">
              <Music className="h-3 w-3" />
              {selectedInfo ? 'Selected Note' : 'Selection'}
            </span>
          </SectionHeader>

          {!selectedInfo ? (
            <div className="px-3 py-4 text-center text-xs text-zinc-600">
              <MousePointerIcon />
              <p className="mt-2">No selection</p>
              <p className="mt-1 text-zinc-700">
                Click a note to inspect it
              </p>
            </div>
          ) : (
            <div className="px-3 py-2">
              {selectedInfo.note.type === 'note' && selectedInfo.note.pitch ? (
                <div className="space-y-0.5">
                  <PropRow
                    label="Pitch"
                    value={formatPitch(
                      selectedInfo.note.pitch.step,
                      selectedInfo.note.pitch.octave,
                      selectedInfo.note.pitch.alter
                    )}
                  />
                  <PropRow
                    label="Duration"
                    value={formatDuration(selectedInfo.note.duration)}
                  />
                  <PropRow
                    label="Beat"
                    value={selectedInfo.note.beatPosition + 1}
                  />
                  <PropRow
                    label="Measure"
                    value={selectedInfo.measureNumber}
                  />
                  <PropRow label="Part" value={selectedInfo.partName} />
                </div>
              ) : (
                <div className="space-y-0.5">
                  <PropRow label="Type" value="Rest" />
                  <PropRow
                    label="Duration"
                    value={formatDuration(selectedInfo.note.duration)}
                  />
                  <PropRow
                    label="Beat"
                    value={selectedInfo.note.beatPosition + 1}
                  />
                  <PropRow
                    label="Measure"
                    value={selectedInfo.measureNumber}
                  />
                  <PropRow label="Part" value={selectedInfo.partName} />
                </div>
              )}

              <div className="mt-3 pt-2 border-t border-zinc-800">
                <Button
                  variant="destructive"
                  size="sm"
                  className="w-full h-7 text-xs gap-1"
                  onClick={handleDeleteSelected}
                >
                  <Trash2 className="h-3 w-3" />
                  Delete Note
                </Button>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Footer */}
      <div className="px-3 py-2 border-t border-zinc-800">
        <p className="text-xs text-zinc-600">
          Valence Studios · Hydrogen v0.1
        </p>
      </div>
    </div>
  );
}

function MousePointerIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mx-auto text-zinc-700"
    >
      <path d="m4 4 7.07 17 2.51-7.39L21 11.07z" />
    </svg>
  );
}
