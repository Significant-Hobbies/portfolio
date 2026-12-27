type FinishedBook = {
  title: string;
  author: string;
  finishedOn?: string;
  format?: 'Audio' | 'Print' | 'Ebook';
};

// Add confirmed finishes at the top. Leave unknown dates and formats unset.
export const finishedBooks: FinishedBook[] = [
  { title: 'Advice from a Blob', author: 'Lennnie' },
  { title: 'The 48 Laws of Power', author: 'Robert Greene' },
  { title: 'The Book of Clarity', author: 'Paras Chopra' },
  { title: 'Big Mushy Happy Lump', author: 'Sarah Andersen' },
  { title: 'A Very Punchable Face', author: 'Colin Jost' },
  { title: 'Atomic Habits', author: 'James Clear' },
  { title: 'Daring Greatly', author: 'Brené Brown' },
  { title: 'Eat That Frog!', author: 'Brian Tracy' },
  { title: 'Goals!', author: 'Brian Tracy' },
  {
    title: 'How to Win Friends and Influence People',
    author: 'Dale Carnegie',
  },
  { title: 'Rich Dad Poor Dad', author: 'Robert T. Kiyosaki' },
  { title: 'The Alchemist', author: 'Paulo Coelho' },
  { title: 'The Go-Giver', author: 'Bob Burg and John David Mann' },
];

export const currentBooks = [
  {
    label: 'Currently reading',
    books: [
      { title: 'Co-Intelligence', author: 'Ethan Mollick' },
      { title: 'The Mom Test', author: 'Rob Fitzpatrick' },
      { title: 'Four Thousand Weeks', author: 'Oliver Burkeman' },
      { title: 'Don’t Make Me Think, Revisited', author: 'Steve Krug' },
      { title: 'Exhalation', author: 'Ted Chiang' },
      { title: 'AI Engineering', author: 'Chip Huyen' },
      {
        title: 'Smallville Season 11, Vol. 1: Guardian',
        author: 'Bryan Q. Miller',
      },
      {
        title: 'Designing Data-Intensive Applications',
        author: 'Martin Kleppmann',
      },
      { title: 'A Psalm for the Wild-Built', author: 'Becky Chambers' },
    ],
  },
  {
    label: 'Currently listening',
    books: [
      { title: 'Dungeon Crawler Carl', author: 'Matt Dinniman' },
      { title: 'Children of Time', author: 'Adrian Tchaikovsky' },
    ],
  },
];
