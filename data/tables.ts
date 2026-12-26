// Sample tables for the home page. The requests are made up and the page says so.
// The jobs on the gold cards are real: each one was on the November 14 list.
export interface Seat { field: string; ask: string }
export interface SampleTable { id: string; you: Seat; others: [Seat, Seat, Seat, Seat]; guest: string; why: string }

export const TABLES: SampleTable[] = [
  {
    id: 'medicine',
    you: { field: 'Biology', ask: 'What happens between a lab result and a pharmacy shelf?' },
    others: [
      { field: 'Law', ask: 'Who decides what a new drug costs?' },
      { field: 'Film', ask: 'I’m filming a clinical trial. What does everyone get wrong?' },
      { field: 'Nursing', ask: 'Who listens when a treatment isn’t working?' },
      { field: 'Economics', ask: 'How do you price something people can’t skip?' },
    ],
    guest: 'SVP at a drug company',
    why: 'How does a medicine get to a person?',
  },
  {
    id: 'making',
    you: { field: 'Mechanical engineering', ask: 'My prototype works once. Who helps me make ten thousand?' },
    others: [
      { field: 'Business', ask: 'How do I get a factory to say yes to a small order?' },
      { field: 'Chemistry', ask: 'Why does a candle smell different lit than in the jar?' },
      { field: 'History', ask: 'I read old factory manuals for fun. Who needs that?' },
      { field: 'Design', ask: 'Who has the last word on what the box looks like?' },
    ],
    guest: 'VP of Candles',
    why: 'How does an idea end up on a shelf?',
  },
  {
    id: 'audience',
    you: { field: 'Computer science', ask: 'My game has 40 players and they all know me. Now what?' },
    others: [
      { field: 'Theater', ask: 'How do you find the first 100 people for a show?' },
      { field: 'Psychology', ask: 'Can something be calming and not boring?' },
      { field: 'Music', ask: 'Who hires composers who can’t read music?' },
      { field: 'Economics', ask: 'How does a free game pay anyone?' },
    ],
    guest: 'Co-founder of a game lab',
    why: 'How do you get strangers to try what you made?',
  },
  {
    id: 'transit',
    you: { field: 'Political science', ask: 'I want to work in public safety and I’ve never met a chief.' },
    others: [
      { field: 'Civil engineering', ask: 'Who decides where a bus stop goes?' },
      { field: 'Social work', ask: 'Who do I call when a rider needs help, not a ticket?' },
      { field: 'Data science', ask: 'What would you do with ten years of train data?' },
      { field: 'Journalism', ask: 'What do reporters get wrong about the trains?' },
    ],
    guest: 'Deputy chief, LA Metro police',
    why: 'Who looks after the people on the train?',
  },
];
