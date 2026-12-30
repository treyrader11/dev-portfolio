import Rounded from "@/components/Rounded";
import { cn, slugify } from "@/lib/utils";
import LaptopMockup from "./laptop-mockup";
import LatestWorkCardFront from "./latest-work-card-front";
import type { ProjectData } from "@/types/data";

interface Props {
  project: ProjectData;
  /** Defaults to the project page; the home Clients section passes /clients/<slug>. */
  href?: string;
  /** Show the project's cover/shots here (when a demo video has the front). */
  showCover?: boolean;
  /** Reveals the cover carousel's arrows/dots. */
  showControls?: boolean;
}

// Back face of the flip card — the same laptop frame as the front, with either the
// project cover (when the front plays a demo) or the mockup-back image inside, and the "View" button overlaid on the screen. Sits
// inside a `relative` wrapper (from LatestWorkFlipCard) so the button centers over
// the mockup and layers above the frame.
export default function LatestWorkCardBack({
  project,
  href,
  showCover,
  showControls,
}: Props) {
  return (
    <>
      {showCover ? (
        <LatestWorkCardFront project={project} showControls={showControls} />
      ) : (
        <LaptopMockup
          src="/shots/mockup-back.png"
          alt={`${project.title} — view project`}
          className="w-full"
        />
      )}
      <Rounded
        text="View"
        backgroundColor="purple"
        className={cn(
          "bg-purple-400",
          "p-4",
          "absolute",
          "left-1/2",
          // Low on the screen over a cover, so it does not hide the logo/headline.
          showCover ? "top-[64%]" : "top-1/2",
          "z-20",
          "-translate-x-1/2",
          "-translate-y-1/2"
        )}
        href={href ?? `/portfolio/${slugify(project.title)}`}
      />
    </>
  );
}
