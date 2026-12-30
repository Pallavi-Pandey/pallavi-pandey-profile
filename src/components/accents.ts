// Accent colors cycled across cards, icons and chips.
// hex drives CSS variables (border glow, spotlight); the classes tint icon tiles.
export const accents = [
    { hex: '#818cf8', text: 'text-accent-indigo', hoverText: 'group-hover:text-accent-indigo', tile: 'bg-accent-indigo/10 border-accent-indigo/25', spot: 'rgba(129, 140, 248, 0.12)' },
    { hex: '#2dd4bf', text: 'text-accent-teal', hoverText: 'group-hover:text-accent-teal', tile: 'bg-accent-teal/10 border-accent-teal/25', spot: 'rgba(45, 212, 191, 0.12)' },
    { hex: '#fbbf24', text: 'text-accent-amber', hoverText: 'group-hover:text-accent-amber', tile: 'bg-accent-amber/10 border-accent-amber/25', spot: 'rgba(251, 191, 36, 0.10)' },
    { hex: '#fb7185', text: 'text-accent-rose', hoverText: 'group-hover:text-accent-rose', tile: 'bg-accent-rose/10 border-accent-rose/25', spot: 'rgba(251, 113, 133, 0.11)' },
] as const;

export const accentAt = (i: number) => accents[i % accents.length];

// Inline style that feeds a card's accent into .glow-card and .spotlight
export const accentStyle = (i: number) =>
    ({ '--accent': accentAt(i).hex, '--spot': accentAt(i).spot }) as React.CSSProperties;
