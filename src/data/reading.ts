type FinishedBook = {
  title: string;
  author: string;
  finishedOn?: string;
  format?: 'Audio' | 'Print' | 'Ebook';
};

// Add confirmed finishes at the top. Leave unknown dates and formats unset.
export const finishedBooks: FinishedBook[] = [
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
