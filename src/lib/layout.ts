export interface CardLayout {
  gridClasses: string;
  /** True when the first card spans the full row so an odd count never leaves a lone card. */
  hasFeaturedLead: boolean;
}

/**
 * Picks the grid for a list of cards from its size, so the last row is never an orphan:
 * multiples of three use three columns, other even counts use two, and other odd counts
 * use two columns with a full-width lead card. Class names are written out in full so
 * Tailwind can find them.
 */
export function getCardLayout(count: number): CardLayout {
  if (count > 0 && count % 3 === 0) {
    return { gridClasses: "gap-7 sm:grid-cols-2 lg:grid-cols-3", hasFeaturedLead: false };
  }

  return { gridClasses: "gap-7 sm:grid-cols-2", hasFeaturedLead: count >= 3 && count % 2 === 1 };
}

export function isFeaturedCard(index: number, layout: CardLayout): boolean {
  return layout.hasFeaturedLead && index === 0;
}
