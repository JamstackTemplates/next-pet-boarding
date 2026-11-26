import type { ReactNode } from 'react';
import { QuiltDivider } from './art/quilt';

/**
 * Inner-page heading on a sprig-wallpaper band with quilt trim. The handwritten `note` sits above
 * the title like a pencilled room label; `art` floats on the right at wide screens.
 */
export function PageHead({ note, title, children, art, seed = 0 }: {
  note: string;
  title: ReactNode;
  children?: ReactNode;
  art?: ReactNode;
  seed?: number;
}) {
  return <header className="wallpaper overflow-hidden bg-paper-deep">
    <div className="wrap grid items-end gap-8 pt-[clamp(2.5rem,6vw,4.5rem)] pb-[clamp(2rem,4vw,3rem)] md:grid-cols-[1fr_auto]">
      <div>
        <p className="eyebrow-hand">{note}</p>
        <h1 className="mt-2 max-w-[16ch] text-[clamp(2.6rem,6.5vw,4.8rem)]">{title}</h1>
        {children ? <div className="mt-5 max-w-(--measure) text-[clamp(1.06rem,1.6vw,1.2rem)] text-muted">{children}</div> : null}
      </div>
      {art ? <div className="art hidden md:block">{art}</div> : null}
    </div>
    <QuiltDivider className="h-5 w-full" count={40} seed={seed} />
  </header>;
}
