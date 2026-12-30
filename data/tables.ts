// Sample tables for the home page. The requests are made up, and the page says so.
// Each executive's job is a real one from the November 14 list.

/**
 * The field letters. Same letters as the Meridian software, so a field looks the same on the
 * website, the phone, the name tag and the room map. If a color changes, change it in both.
 */
export const FIELDS = {
  B: { name: 'Business and sales', color: '#7A4F1C' },
  T: { name: 'Technology and engineering', color: '#24565C' },
  F: { name: 'Finance and real estate', color: '#4A5A34' },
  H: { name: 'Health', color: '#8A3A36' },
  M: { name: 'Film, music and media', color: '#5C3A5E' },
  S: { name: 'Sports', color: '#9A4A1E' },
  L: { name: 'Law and government', color: '#2C4160' },
  E: { name: 'Education and nonprofit', color: '#5E5B22' },
  R: { name: 'Research and science', color: '#3A5A86' },
  D: { name: 'Art and design', color: '#8E3F5C' },
} as const;
export type FieldLetter = keyof typeof FIELDS;

export interface Seat { letter: FieldLetter; who: string; ask?: string }
export interface SampleTable { you: Required<Seat>; executive: Seat; others: [Required<Seat>, Required<Seat>] }

export const TABLES: SampleTable[] = [
  {
    you: { letter: 'T', who: 'Mechanical engineering student', ask: 'My prototype works once. Who helps me make ten thousand?' },
    executive: { letter: 'B', who: 'A vice president of manufacturing' },
    others: [
      { letter: 'B', who: 'Business student', ask: 'How do I get a factory to take a small order?' },
      { letter: 'D', who: 'Design student', ask: 'Who decides what the box looks like?' },
    ],
  },
  {
    you: { letter: 'R', who: 'Biology student', ask: 'What happens between a lab result and a pharmacy shelf?' },
    executive: { letter: 'H', who: 'A senior vice president at a drug company' },
    others: [
      { letter: 'L', who: 'Law student', ask: 'Who decides what a new drug costs?' },
      { letter: 'M', who: 'Film student', ask: 'I’m filming a clinical trial. What does everyone get wrong?' },
    ],
  },
  {
    you: { letter: 'D', who: 'Game design student', ask: 'My game has 40 players and they all know me. Now what?' },
    executive: { letter: 'M', who: 'The co-founder of a game lab' },
    others: [
      { letter: 'M', who: 'Theater student', ask: 'How do you find the first 100 people for a show?' },
      { letter: 'H', who: 'Psychology student', ask: 'Can something be calming and not boring?' },
    ],
  },
  {
    you: { letter: 'L', who: 'Political science student', ask: 'I want to work in public safety and I’ve never met a chief.' },
    executive: { letter: 'L', who: 'A deputy police chief' },
    others: [
      { letter: 'T', who: 'Civil engineering student', ask: 'Who decides where a bus stop goes?' },
      { letter: 'M', who: 'Journalism student', ask: 'What do reporters get wrong about the trains?' },
    ],
  },
];
