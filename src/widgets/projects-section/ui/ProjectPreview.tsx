import { renderDevicePreview } from "@/entities/project/ui";
import { Iphone } from "@/shared/ui/iphone-frame";

import type { ProjectPreviewProps } from "../types";

/**
 * Decorative mock screen. `inert` + aria-hidden keep the mock's own buttons
 * and headings out of the tab order and the accessibility tree.
 */
export const ProjectPreview = ({ entry }: ProjectPreviewProps) => {
  if (entry.device === "iphone") {
    return (
      <div
        aria-hidden
        inert
        className="relative flex h-full items-start justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,rgba(52,211,153,0.18),transparent_65%)]"
      >
        <div className="mt-[7%] w-[34%] transition-transform duration-500 group-hover/card:-translate-y-2">
          <Iphone showHeader>{renderDevicePreview(entry.previewId)}</Iphone>
        </div>
      </div>
    );
  }

  const showChrome = entry.showBrowserChrome ?? true;

  return (
    <div aria-hidden inert className="flex h-full flex-col">
      {showChrome && (
        <div className="flex h-6 shrink-0 items-center gap-1.5 border-b border-white/[0.06] bg-[#13151b] px-3">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="mx-auto font-mono text-[9px] text-white/30">{entry.addressBarText}</span>
        </div>
      )}
      <div className="relative min-h-0 flex-1 overflow-hidden">{renderDevicePreview(entry.previewId)}</div>
    </div>
  );
};
