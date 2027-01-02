import * as React from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
} from "lucide-react";
import { DayPicker, type ChevronProps } from "react-day-picker";

import { cn } from "../utils/cn";
import { buttonVariants } from "./button";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

const CHEVRONS = {
  up: ChevronUp,
  down: ChevronDown,
  left: ChevronLeft,
  right: ChevronRight,
} as const;

function CalendarChevron({ className, orientation = "left" }: ChevronProps) {
  const Icon = CHEVRONS[orientation];
  return <Icon aria-hidden="true" className={cn("h-4 w-4", className)} />;
}

const navButton = cn(
  buttonVariants({ variant: "outline" }),
  "absolute top-0 z-10 h-8 w-8 bg-transparent p-0 aria-disabled:pointer-events-none aria-disabled:opacity-50",
);

function Calendar({
  className,
  classNames,
  components,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("w-fit p-3", className)}
      classNames={{
        // The navigation is positioned against the months, or against the month
        // itself when `navLayout` renders it inside.
        months: "relative flex flex-col gap-4 sm:flex-row",
        month: cn("space-y-3", props.navLayout && "relative"),
        month_caption: "flex h-8 items-center justify-center px-9",
        caption_label: "inline-flex items-center gap-1 text-sm font-medium",
        dropdowns: "flex items-center gap-2",
        dropdown_root:
          "relative rounded-lg border border-input px-2 py-1 has-focus-visible:ring-2 has-focus-visible:ring-ring",
        dropdown:
          "absolute inset-0 w-full cursor-pointer bg-popover text-popover-foreground opacity-0",
        nav: "absolute inset-x-0 top-0",
        button_previous: cn(navButton, "start-0"),
        button_next: cn(navButton, "end-0"),
        month_grid: "border-separate border-spacing-x-0 border-spacing-y-1",
        weekday: "h-8 w-9 text-xs font-normal text-muted-foreground",
        week_number: "h-9 w-9 text-center text-xs text-muted-foreground",
        // Day state lives on the grid cell, so it styles the button from there.
        day: "relative h-9 w-9 p-0 text-center text-sm focus-within:z-10",
        day_button: cn(
          buttonVariants({ variant: "ghost" }),
          "h-9 w-9 p-0 font-normal",
        ),
        selected:
          "[&:not(.day-range-middle)>button]:bg-primary [&:not(.day-range-middle)>button]:text-primary-foreground",
        range_start: "rounded-s-lg bg-accent",
        range_middle:
          "day-range-middle bg-accent text-accent-foreground first:rounded-s-lg last:rounded-e-lg",
        range_end: "rounded-e-lg bg-accent",
        today:
          "[&:not([aria-selected])>button]:bg-accent [&:not([aria-selected])>button]:text-accent-foreground",
        outside: "opacity-50 not-aria-selected:text-muted-foreground",
        disabled: "text-muted-foreground opacity-50",
        hidden: "invisible",
        ...classNames,
      }}
      components={{ Chevron: CalendarChevron, ...components }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
