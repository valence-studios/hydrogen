import React from 'react';
import { useEditorStore } from '@/features/editor/editorStore';
import { useScoreStore, findNote, countNotes } from '@/features/score/scoreStore';
import { Duration } from '@/features/score/scoreModel';

function formatDuration(d: Duration): string {
  switch (d) {
    case Duration.Whole:     return 'Whole';
    case Duration.Half:      return 'Half';
    case Duration.Quarter:   return 'Quarter';
    case Duration.Eighth:    return 'Eighth';
    case Duration.Sixteenth: return 'Sixteenth';
  }
}

function Divider() {
  return (
    <div className="h-3 w-px bg-zinc-700 mx-2" />
  );
}

export function StatusBar() {
  const activeTool = useEditorStore((s) => s.activeTool);
  const selection = useEditorStore((s) => s.selection);
  const zoom = useEditorStore((s) => s.zoom);
  const isPlaying = useEditorStore((s) => s.isPlaying);
  const activeDuration = useEditorStore((s) => s.activeDuration);

  const score = useScoreStore((s) => s.score);
  const totalMeasures = score.parts[0]?.staves[0]?.measures.length ?? 0;
  const firstPartName = score.parts[0]?.name ?? '—';

  let selectionText = 'No selection';
  if (selection) {
    const info = findNote(
      score,
      selection.partId,
      selection.staffId,
      selection.measureId,
      selection.noteId
    );
    if (info) {
      if (info.note.type === 'note' && info.note.pitch) {
        const { step, octave, alter } = info.note.pitch;
        const acc = alter === 1 ? '#' : alter === -1 ? 'b' : '';
        selectionText = `Note: ${step}${acc}${octave} ${formatDuration(info.note.duration)}`;
      } else {
        selectionText = `Rest: ${formatDuration(info.note.duration)}`;
      }
    }
  }

  const modeLabel =
    activeTool === 'select'
      ? 'SELECT'
      : activeTool === 'note'
      ? 'NOTE ENTRY'
      : 'REST ENTRY';

  return (
    <div className="h-6 shrink-0 flex items-center bg-zinc-950 border-t border-zinc-800 px-3 text-xs text-zinc-500 select-none">
      {/* Mode */}
      <span
        className={
          activeTool !== 'select'
            ? 'text-blue-400 font-medium'
            : 'text-zinc-500'
        }
      >
        {modeLabel}
      </span>

      <Divider />

      {/* Active duration (when in note mode) */}
      {activeTool === 'note' && (
        <>
          <span className="text-zinc-500">
            {formatDuration(activeDuration)}
          </span>
          <Divider />
        </>
      )}

      {/* Selection info */}
      <span>{selectionText}</span>

      <Divider />

      {/* Active part */}
      <span>{firstPartName}</span>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Playing indicator */}
      {isPlaying && (
        <>
          <span className="text-green-400 font-medium">PLAYING</span>
          <Divider />
        </>
      )}

      {/* Measure count */}
      <span>{totalMeasures} measures</span>

      <Divider />

      {/* Zoom */}
      <span>{zoom}%</span>
    </div>
  );
}
