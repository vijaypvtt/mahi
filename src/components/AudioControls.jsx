import { Volume2, VolumeX, Sparkles } from 'lucide-react';

export default function AudioControls({ musicOn, sfxOn, onToggleMusic, onToggleSfx }) {
  return (
    <div
      style={{
        top: 'max(0.85rem, env(safe-area-inset-top))',
        right: 'max(0.85rem, env(safe-area-inset-right))',
      }}
      className="fixed z-50 flex items-center gap-2"
    >
      <button
        onClick={onToggleSfx}
        title={sfxOn ? 'Mute interaction sounds' : 'Unmute interaction sounds'}
        aria-label={sfxOn ? 'Mute interaction sounds' : 'Unmute interaction sounds'}
        className={`flex items-center justify-center gap-1.5 min-h-[40px] min-w-[40px] px-3 py-2 rounded-full text-xs font-medium bg-white/90 sm:bg-white/75 sm:backdrop-blur-md border transition-all shadow-sm cursor-pointer active:scale-95 ${
          sfxOn
            ? 'border-[#E2C6D7] text-[#5C4754] hover:bg-white'
            : 'bg-white/70 border-white/60 text-[#9B8A94]'
        }`}
      >
        <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
        <span className="hidden sm:inline">{sfxOn ? 'SFX On' : 'SFX Off'}</span>
      </button>

      <button
        onClick={onToggleMusic}
        title={musicOn ? 'Mute background music' : 'Play background music'}
        aria-label={musicOn ? 'Mute background music' : 'Play background music'}
        className={`flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-full text-xs font-medium bg-white/90 sm:bg-white/80 sm:backdrop-blur-md border transition-all shadow-sm cursor-pointer active:scale-95 ${
          musicOn
            ? 'border-[#C9A86A]/50 text-[#3B2F37] hover:bg-white'
            : 'bg-white/70 border-white/60 text-[#8D7B85]'
        }`}
      >
        {musicOn ? (
          <Volume2 className="w-4 h-4 text-[#C9A86A]" />
        ) : (
          <VolumeX className="w-4 h-4" />
        )}
        <span>{musicOn ? 'Music' : 'Muted'}</span>
      </button>
    </div>
  );
}
