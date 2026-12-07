import { useContent } from '../../content';
import { useLang } from '../../i18n/LangContext';
import { DevNote } from '../ui/DevNote';

/**
 * Portrait slot. Uses `site.photo` when set; otherwise a typographic monogram
 * that is designed to stand on its own until a photo is added.
 */
export function Portrait({ className }: { className?: string }) {
  const { lang } = useLang();
  const { site } = useContent();
  const alt = lang === 'ar' ? `صورة ${site.name}` : `Portrait of ${site.name}`;
  if (site.photo || site.photoCutout) {
    return (
      <div className={`${className ?? ''} group/portrait relative`}>
        {site.photoCutout ? (
          <>
            {/* Designed backdrop: charcoal, fine grid, soft accent glow — only behind the person */}
            <div aria-hidden="true" className="absolute inset-0 bg-[#141416]" />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  'linear-gradient(#edebe6 1px, transparent 1px), linear-gradient(90deg, #edebe6 1px, transparent 1px)',
                backgroundSize: '22px 22px',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{ background: 'radial-gradient(circle at 50% 38%, rgba(255,77,46,0.28), transparent 58%)' }}
            />
            <img
              src={site.photoCutout}
              alt={alt}
              className="relative h-full w-full origin-bottom object-contain object-bottom pt-3 transition-transform duration-700 ease-expo group-hover/portrait:scale-[1.03]"
              loading="eager"
              decoding="async"
              {...{ fetchpriority: "high" }}
            />
          </>
        ) : (
          <img
            src={site.photo!}
            alt={alt}
            className="h-full w-full object-cover object-[50%_18%] transition-transform duration-700 ease-expo group-hover/portrait:scale-[1.03]"
            loading="eager"
            decoding="async"
            {...{ fetchpriority: "high" }}
          />
        )}
      </div>
    );
  }

  const initials = `${site.firstName.charAt(0)}${site.lastName.replace(/^Al-?/i, '').charAt(0)}`;

  return (
    <div className={className} role="img" aria-label={`${site.name} monogram`}>
      <div className="relative flex h-full w-full flex-col justify-between bg-surface p-4">
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          <defs>
            <pattern id="portrait-lines" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" className="stroke-fg/[0.06]" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#portrait-lines)" />
        </svg>
        <div className="relative flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Fig. 01</span>
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        </div>
        <div className="relative">
          <span className="block font-display text-[clamp(4rem,9vw,7.5rem)] font-medium leading-[0.8] tracking-[-0.06em]">
            {initials}
          </span>
          <span className="mt-3 block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            {site.nickname}
          </span>
        </div>
        <div className="relative">
          <DevNote>add photo: site.photo</DevNote>
        </div>
      </div>
    </div>
  );
}
