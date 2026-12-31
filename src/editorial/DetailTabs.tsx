import type { LucideIcon } from "lucide-react";
import { cn } from "../utils/cn";
import { detailPanelId, detailTabId } from "./detailTabIds";

export interface DetailTab<TId extends string = string> {
  id: TId;
  label: string;
  icon?: LucideIcon;
  /** Hidden from the badge when zero. */
  count?: number;
}

export interface DetailTabsProps<TId extends string = string> {
  tabs: DetailTab<TId>[];
  activeTab: TId;
  onTabChange: (id: TId) => void;
  className?: string;
  /** Prefix used to build the tab/panel element ids for aria wiring. */
  idPrefix?: string;
}

/**
 * Tab strip for switching content groups inside a detail surface.
 * Purely presentational: the caller owns the active state and the panels.
 */
export const DetailTabs = <TId extends string = string>({
  tabs,
  activeTab,
  onTabChange,
  className,
  idPrefix,
}: DetailTabsProps<TId>) => (
  <div
    role="tablist"
    className={cn(
      "flex items-center gap-2 border-b border-border overflow-x-auto",
      className,
    )}
  >
    {tabs.map((tab) => {
      const Icon = tab.icon;
      const isActive = activeTab === tab.id;
      return (
        <button
          key={tab.id}
          type="button"
          role="tab"
          id={idPrefix ? detailTabId(idPrefix, tab.id) : undefined}
          aria-controls={idPrefix ? detailPanelId(idPrefix, tab.id) : undefined}
          aria-selected={isActive}
          tabIndex={isActive ? 0 : -1}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            "relative flex items-center gap-2 px-4 py-3 text-sm font-medium transition whitespace-nowrap",
            isActive
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {Icon ? <Icon size={14} /> : null}
          <span>{tab.label}</span>
          {tab.count !== undefined && tab.count > 0 && (
            <span
              className={cn(
                "ml-1 text-[10px] px-1.5 py-0.5 rounded-full",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {tab.count}
            </span>
          )}
          {isActive && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-t-full" />
          )}
        </button>
      );
    })}
  </div>
);

export default DetailTabs;
