import { asset } from '../../lib/paths';
import { Icon } from './icons';

/**
 * The yard cam as an old four-pane window looking onto the play yard: a painted illustration
 * (public/yard-cam.jpg, in the same watercolour style as the hero) with a small camera badge
 * clipped to the frame. The badge's REC lamp glows only when a parent sets data-cam="on"
 * (see YardCamStatus in components/live-status.tsx); no video is embedded.
 */
export function YardCamWindow({ className = '' }: { className?: string }) {
  return <div className={`art relative ${className}`}>
    <img
      src={asset('/yard-cam.jpg')}
      alt="Watercolour illustration of the daycare play yard seen through an old wooden window: a golden retriever and a border collie chase a tennis ball past a tyre and a little ramp, with the Flatirons beyond the picket fence"
      width={1152}
      height={928}
      loading="lazy"
      decoding="async"
      className="block h-auto w-full rounded-[.6rem] border-2 border-ink shadow-[var(--card-shadow)]"
    />
    <span aria-hidden="true" className="absolute -top-3 right-[8%] flex items-center gap-1.5 rounded-md border-2 border-ink bg-[var(--silhouette)] px-2 py-1 text-[#F4E7D3] shadow-[var(--card-shadow)]">
      <Icon name="camera" className="h-4 w-4" />
      <span className="rec-lamp inline-block h-2.5 w-2.5 rounded-full" />
    </span>
  </div>;
}
