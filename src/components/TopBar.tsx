import React from 'react';
import {
  Music,
  Play,
  Square,
  Undo2,
  Redo2,
  MousePointer2,
  Pencil,
  ZoomIn,
  ZoomOut,
  FileText,
  FilePlus,
  FolderOpen,
  Save,
  Download,
  LogOut,
  Scissors,
  Copy,
  Clipboard,
  Trash2,
  CheckSquare,
  Eye,
  Plus,
  Music2,
  Settings,
  HelpCircle,
  Info,
  Activity,
  RotateCcw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuShortcut,
} from '@/components/ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useEditorStore } from '@/features/editor/editorStore';
import { Duration } from '@/features/score/scoreModel';
import { cn } from '@/lib/utils';

const DURATION_LABELS: { duration: Duration; label: string; key: string }[] = [
  { duration: Duration.Whole,      label: '𝅝', key: '1' },
  { duration: Duration.Half,       label: '𝅗𝅥', key: '2' },
  { duration: Duration.Quarter,    label: '♩', key: '4' },
  { duration: Duration.Eighth,     label: '♪', key: '8' },
  { duration: Duration.Sixteenth,  label: '♬', key: '16' },
];

export function TopBar() {
  const {
    activeTool,
    activeDuration,
    isPlaying,
    zoom,
    setActiveTool,
    setActiveDuration,
    setZoom,
    togglePlayback,
  } = useEditorStore();

  return (
    <div className="h-10 flex items-center bg-zinc-900 border-b border-zinc-800 px-2 gap-1 shrink-0 select-none">
      {/* Logo */}
      <div className="flex items-center gap-1.5 px-2">
        <Music className="h-4 w-4 text-blue-400" />
        <span className="text-sm font-semibold text-zinc-100 tracking-tight">
          Hydrogen
        </span>
      </div>

      <Separator orientation="vertical" className="h-5 mx-1 bg-zinc-700" />

      {/* File menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-zinc-300 hover:text-zinc-100 hover:bg-zinc-800">
            File
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="bg-zinc-900 border-zinc-700 text-zinc-200 min-w-[180px]">
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <FilePlus className="h-3.5 w-3.5" /> New Score
            <DropdownMenuShortcut>Ctrl+N</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <FolderOpen className="h-3.5 w-3.5" /> Open Score…
            <DropdownMenuShortcut>Ctrl+O</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSeparator className="bg-zinc-700" />
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <Save className="h-3.5 w-3.5" /> Save
            <DropdownMenuShortcut>Ctrl+S</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <Save className="h-3.5 w-3.5" /> Save As…
            <DropdownMenuShortcut>Ctrl+Shift+S</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSeparator className="bg-zinc-700" />
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <Download className="h-3.5 w-3.5" /> Export as PDF
          </DropdownMenuItem>
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <FileText className="h-3.5 w-3.5" /> Export as MusicXML
          </DropdownMenuItem>
          <DropdownMenuSeparator className="bg-zinc-700" />
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <LogOut className="h-3.5 w-3.5" /> Exit
            <DropdownMenuShortcut>Alt+F4</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Edit menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-zinc-300 hover:text-zinc-100 hover:bg-zinc-800">
            Edit
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="bg-zinc-900 border-zinc-700 text-zinc-200 min-w-[180px]">
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <Undo2 className="h-3.5 w-3.5" /> Undo
            <DropdownMenuShortcut>Ctrl+Z</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <Redo2 className="h-3.5 w-3.5" /> Redo
            <DropdownMenuShortcut>Ctrl+Y</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSeparator className="bg-zinc-700" />
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <Scissors className="h-3.5 w-3.5" /> Cut
            <DropdownMenuShortcut>Ctrl+X</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <Copy className="h-3.5 w-3.5" /> Copy
            <DropdownMenuShortcut>Ctrl+C</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <Clipboard className="h-3.5 w-3.5" /> Paste
            <DropdownMenuShortcut>Ctrl+V</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <Trash2 className="h-3.5 w-3.5" /> Delete
            <DropdownMenuShortcut>Del</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSeparator className="bg-zinc-700" />
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <CheckSquare className="h-3.5 w-3.5" /> Select All
            <DropdownMenuShortcut>Ctrl+A</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* View menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-zinc-300 hover:text-zinc-100 hover:bg-zinc-800">
            View
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="bg-zinc-900 border-zinc-700 text-zinc-200 min-w-[180px]">
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2" onClick={() => setZoom(zoom + 10)}>
            <ZoomIn className="h-3.5 w-3.5" /> Zoom In
            <DropdownMenuShortcut>Ctrl++</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2" onClick={() => setZoom(zoom - 10)}>
            <ZoomOut className="h-3.5 w-3.5" /> Zoom Out
            <DropdownMenuShortcut>Ctrl+-</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2" onClick={() => setZoom(100)}>
            <RotateCcw className="h-3.5 w-3.5" /> Zoom to Fit
            <DropdownMenuShortcut>Ctrl+0</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSeparator className="bg-zinc-700" />
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <Eye className="h-3.5 w-3.5" /> Toggle Sidebar
          </DropdownMenuItem>
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <Eye className="h-3.5 w-3.5" /> Toggle Inspector
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Insert menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-zinc-300 hover:text-zinc-100 hover:bg-zinc-800">
            Insert
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="bg-zinc-900 border-zinc-700 text-zinc-200 min-w-[180px]">
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2" onClick={() => setActiveTool('note')}>
            <Music2 className="h-3.5 w-3.5" /> Note
            <DropdownMenuShortcut>N</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2" onClick={() => setActiveTool('rest')}>
            <Activity className="h-3.5 w-3.5" /> Rest
          </DropdownMenuItem>
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <Plus className="h-3.5 w-3.5" /> Add Measure
          </DropdownMenuItem>
          <DropdownMenuSeparator className="bg-zinc-700" />
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <FileText className="h-3.5 w-3.5" /> Time Signature…
          </DropdownMenuItem>
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <Music className="h-3.5 w-3.5" /> Key Signature…
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Playback menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-zinc-300 hover:text-zinc-100 hover:bg-zinc-800">
            Playback
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="bg-zinc-900 border-zinc-700 text-zinc-200 min-w-[180px]">
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2" onClick={togglePlayback}>
            {isPlaying ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {isPlaying ? 'Stop' : 'Play'}
            <DropdownMenuShortcut>Space</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSeparator className="bg-zinc-700" />
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <Activity className="h-3.5 w-3.5" /> Metronome
          </DropdownMenuItem>
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <RotateCcw className="h-3.5 w-3.5" /> Loop
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Help menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="h-7 px-2 text-xs text-zinc-300 hover:text-zinc-100 hover:bg-zinc-800">
            Help
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="bg-zinc-900 border-zinc-700 text-zinc-200 min-w-[180px]">
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <HelpCircle className="h-3.5 w-3.5" /> Documentation
          </DropdownMenuItem>
          <DropdownMenuSeparator className="bg-zinc-700" />
          <DropdownMenuItem className="focus:bg-zinc-800 focus:text-zinc-100 text-xs gap-2">
            <Info className="h-3.5 w-3.5" /> About Hydrogen
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Separator orientation="vertical" className="h-5 mx-1 bg-zinc-700" />

      {/* Playback controls */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              'h-7 w-7 p-0',
              isPlaying
                ? 'text-blue-400 hover:text-blue-300 hover:bg-zinc-800'
                : 'text-zinc-300 hover:text-zinc-100 hover:bg-zinc-800'
            )}
            onClick={togglePlayback}
          >
            {isPlaying ? (
              <Square className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom" className="text-xs">
          {isPlaying ? 'Stop (Space)' : 'Play (Space)'}
        </TooltipContent>
      </Tooltip>

      <Separator orientation="vertical" className="h-5 mx-1 bg-zinc-700" />

      {/* Duration selector */}
      <div className="flex items-center gap-0.5">
        {DURATION_LABELS.map(({ duration, label, key }) => (
          <Tooltip key={duration}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className={cn(
                  'h-7 px-2 text-sm font-medium',
                  activeDuration === duration
                    ? 'bg-blue-600/30 text-blue-300 hover:bg-blue-600/40'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
                )}
                onClick={() => setActiveDuration(duration)}
              >
                {label}
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="text-xs capitalize">
              {duration} note ({key})
            </TooltipContent>
          </Tooltip>
        ))}
      </div>

      <Separator orientation="vertical" className="h-5 mx-1 bg-zinc-700" />

      {/* Tool selector */}
      <div className="flex items-center gap-0.5">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                'h-7 w-7 p-0',
                activeTool === 'select'
                  ? 'bg-blue-600/30 text-blue-300 hover:bg-blue-600/40'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
              )}
              onClick={() => setActiveTool('select')}
            >
              <MousePointer2 className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom" className="text-xs">
            Select tool (Esc)
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                'h-7 w-7 p-0',
                activeTool === 'note'
                  ? 'bg-blue-600/30 text-blue-300 hover:bg-blue-600/40'
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
              )}
              onClick={() => setActiveTool('note')}
            >
              <Pencil className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom" className="text-xs">
            Note entry tool (N)
          </TooltipContent>
        </Tooltip>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Zoom controls */}
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          className="h-7 w-7 p-0 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
          onClick={() => setZoom(zoom - 10)}
        >
          <ZoomOut className="h-3.5 w-3.5" />
        </Button>
        <span className="text-xs text-zinc-400 w-10 text-center tabular-nums">
          {zoom}%
        </span>
        <Button
          variant="ghost"
          size="sm"
          className="h-7 w-7 p-0 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
          onClick={() => setZoom(zoom + 10)}
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </Button>
      </div>

      <Separator orientation="vertical" className="h-5 mx-1 bg-zinc-700" />

      <Button
        variant="ghost"
        size="sm"
        className="h-7 w-7 p-0 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
      >
        <Settings className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}
