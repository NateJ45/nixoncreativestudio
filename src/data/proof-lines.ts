// The short client figures, each copied unchanged from the sourced figure in that client's case
// study. Moved out of index.astro on 2026-12-03 so the home results line and the head of each
// case study (work/[slug].astro, up to two under the outcome) read the same words.

export interface ProofLine {
  figure: string;
  what: string;
  /** The client, exactly as the study's `client` field spells it. */
  who: string;
  /** Words to mark on the study when the figure is worked out rather than printed. */
  find?: string;
}

/* The results line under the headline: one short client figure at a time, on a loop. Every figure
   is copied from the sourced figure in that client's case study (never reworded, never rounded; the
   source is in each study's frontmatter comments), and the words beside it say only what the study
   says. The first is the one that shows before any script. The order mixes the kinds of win (more
   people, more found on Google, money, craft) and never puts one client twice in a row, the last
   included, since the line wraps back to the first. Keep `what` to about 30 characters or less so
   the line fits a 320px phone. */
export const proofLines: ProofLine[] = [
  // 58% is worked out (26 students to 41), so its link marks the line it comes from.
  { figure: '58%', what: 'more students', who: 'West Chester Preschool', find: '41 of 43 places' },
  { figure: '100%', what: 'more clicks from Google', who: 'Reid Design' },
  { figure: '66%', what: 'more visitors a day', who: 'First Baptist Church Muncie' },
  { figure: '94', what: 'journal requests in four weeks', who: 'Theology Matters' },
  { figure: '$264', what: 'a year back from Squarespace', who: 'MAS Monograms' },
  { figure: 'About 60%', what: 'more clicks from Google', who: 'Foundation for Reformed Theology' },
  { figure: '2,345', what: 'finishes on file since 2003', who: 'Stone Steps 50K' },
  { figure: '738%', what: 'more visits in enrollment season', who: 'West Chester Preschool' },
  { figure: '179%', what: 'more appearances in search', who: 'Reid Design' },
  { figure: '458', what: 'essays online, back to 1995', who: 'Theology Matters' },
  { figure: '46,026', what: 'local people reached by ads', who: 'West Chester Preschool' },
  { figure: 'Next morning', what: 'results, with nobody typing', who: 'Stone Steps 50K' },
  {
    figure: '90%',
    what: 'of a library searchable word for word',
    who: 'Foundation for Reformed Theology',
  },
  { figure: '0', what: 'accessibility problems found', who: 'West Chester Preschool' },
  { figure: 'About 300', what: 'essays freed from old PDFs', who: 'Theology Matters' },
  { figure: '$2,544.64', what: "from the school's first store", who: 'West Chester Preschool' },
  { figure: 'About 5,200', what: 'feet of climbing, measured', who: 'Stone Steps 50K' },
  {
    figure: '37',
    what: 'recordings, each with a transcript',
    who: 'Foundation for Reformed Theology',
  },
  { figure: '111', what: 'Instagram posts, up from about six', who: 'West Chester Preschool' },
];
