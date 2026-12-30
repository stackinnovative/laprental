// Fills {placeholders} in CMS copy, e.g. fill(t.ctaText, { price: '₹2,000' }).
// Unknown placeholders are left as they are, so a typo shows up on the page rather than disappearing.
export function fill(template: string, values: Record<string, string | number | null | undefined>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = values[key];
    return value === undefined || value === null ? match : String(value);
  });
}
