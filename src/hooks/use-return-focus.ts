import * as React from "react";

/**
 * Returns focus to the element that was active before a dialog opened.
 * Radix only does this for its own Trigger, so dialogs opened through state
 * (a shortcut, an external button) would otherwise drop keyboard focus.
 * Spread the result on the dialog content.
 */
export function useReturnFocus() {
  const previous = React.useRef<HTMLElement | null>(null);

  const onOpenAutoFocus = React.useCallback(() => {
    previous.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
  }, []);

  const onCloseAutoFocus = React.useCallback((event: Event) => {
    event.preventDefault();
    previous.current?.focus();
    previous.current = null;
  }, []);

  return { onOpenAutoFocus, onCloseAutoFocus };
}
