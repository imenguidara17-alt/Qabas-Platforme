// This file ensures Tailwind v4 generates all dynamic color/tone utilities
// used throughout the app via template literals like `bg-${tone}/15`.
// Do not import — Tailwind's @source scanner picks the literals up.
export const _safelist = `
bg-teal bg-green bg-yellow bg-red
text-teal text-green text-yellow text-red
border-teal border-green border-yellow border-red
bg-teal/5 bg-teal/8 bg-teal/10 bg-teal/15 bg-teal/20 bg-teal/25 bg-teal/30
bg-green/5 bg-green/8 bg-green/10 bg-green/15 bg-green/20 bg-green/25 bg-green/30
bg-yellow/5 bg-yellow/10 bg-yellow/15 bg-yellow/20 bg-yellow/25 bg-yellow/30
bg-red/5 bg-red/8 bg-red/10 bg-red/15 bg-red/20 bg-red/25 bg-red/30
hover:bg-teal/5 hover:bg-teal/10 hover:bg-teal/20
hover:bg-green/10 hover:bg-green/20 hover:bg-green/90
hover:bg-yellow/25
hover:bg-red/10 hover:bg-red/20
border-l-teal border-l-green border-l-yellow border-l-red
from-teal/30 from-green/30 from-yellow/30 from-red/30
from-teal/8 from-green/8 from-yellow/8 from-red/8
via-teal/8 via-green/8 via-yellow/8 via-red/8
to-teal/10 to-green/10 to-yellow/10 to-red/10
from-teal from-green from-yellow from-red
to-teal to-green to-yellow to-red
text-yellow text-teal text-green text-red
focus:text-red focus:text-teal
hover:text-teal hover:text-red
ring-teal/15 ring-teal/20
`;
