import Rounded from "@/components/Rounded";
import { cn, slugify } from "@/lib/utils";
import LaptopMockup from "./laptop-mockup";
import LatestWorkCardFront from "./latest-work-card-front";
import { getClientTheme } from "@/features/portfolio/lib/client-theme";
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
// project cover (when the front plays a demo) or the mockup-back image inside, at
// half opacity so the "View" button overlaid on the screen stands out. Sits inside
// a `relative` wrapper (from LatestWorkFlipCard) so the button layers above the frame.
export default function LatestWorkCardBack({
  project,
  href,
  showCover,
  showControls,
}: Props) {
  const theme = getClientTheme(project.title);

  return (
    <>
      {showCover ? (
        <LatestWorkCardFront
          project={project}
          showControls={showControls}
          dimmed
        />
      ) : (
        <LaptopMockup
          src="/shots/mockup-back.png"
          alt={`${project.title} — view project`}
          className="w-full"
          dimmed
        />
      )}
      <Rounded
        text="View"
        backgroundColor={theme.buttonHover}
        className={cn(
          theme.button,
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
