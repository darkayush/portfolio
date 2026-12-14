/**
 * The column to the right of the printer: the reaction clip on top, the
 * photo stack below it. Shared with Hero so both line up.
 */
export const sideSlot = (compact: boolean) => ({
  left: compact ? 212 : 284, // clear of the Say hi + Resume buttons (269px) and the printer
  clip: compact ? 92 : 128, // square clip box
});
