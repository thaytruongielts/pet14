import { TestData } from './types';

export const tests: TestData[] = [
  {
    id: 'test1',
    title: 'Mock Test 1',
    topic: 'The Secret Code',
    passage: `Tom has always found English grammar difficult. For years, he (1) _______ with verb tenses. He never knew when to use "did" or "have done". The rules seemed chaotic to him.
    
However, everything changed last month when a new teacher, Mrs. Green, arrived. She told the class that grammar is actually like mathematics. "Sentences (2) _______ like equations," she explained. She showed them how to combine Time and Form to build any sentence.
    
Now, Tom (3) _______ a new way of thinking. When he looks at a sentence, he asks: "Is the subject doing the action, or (4) _______ the action?" This helps him decide between Active and Passive voice.
    
Thanks to this method, Tom is much more confident. At 9 AM tomorrow, he (5) _______ his final English exam. He is sure that all the questions (6) _______ correctly by him. He believes he has finally cracked the code.`,
    questions: [
      {
        id: 1,
        options: [
          { id: 'A', text: 'struggle' },
          { id: 'B', text: 'struggled' },
          { id: 'C', text: 'has struggled' },
          { id: 'D', text: 'was struggling' },
        ],
        correctAnswerId: 'C', // "For years" + "Has always found" (intro) implies Present Perfect duration leading up to the change.
      },
      {
        id: 2,
        options: [
          { id: 'A', text: 'build' },
          { id: 'B', text: 'are built' },
          { id: 'C', text: 'building' },
          { id: 'D', text: 'built' },
        ],
        correctAnswerId: 'B', // Passive voice present simple
      },
      {
        id: 3,
        options: [
          { id: 'A', text: 'is using' },
          { id: 'B', text: 'used' },
          { id: 'C', text: 'uses' },
          { id: 'D', text: 'has used' },
        ],
        correctAnswerId: 'C', // Present simple for general habit/state "Now Tom uses..."
      },
      {
        id: 4,
        options: [
          { id: 'A', text: 'is it received' },
          { id: 'B', text: 'is it receiving' },
          { id: 'C', text: 'does it receive' },
          { id: 'D', text: 'has it received' },
        ],
        correctAnswerId: 'B', // Parallel structure with "Is the subject doing" -> "is it receiving"
      },
      {
        id: 5,
        options: [
          { id: 'A', text: 'will take' },
          { id: 'B', text: 'takes' },
          { id: 'C', text: 'will be taking' },
          { id: 'D', text: 'took' },
        ],
        correctAnswerId: 'C', // Future continuous for specific time
      },
      {
        id: 6,
        options: [
          { id: 'A', text: 'will answer' },
          { id: 'B', text: 'will be answered' },
          { id: 'C', text: 'are answered' },
          { id: 'D', text: 'have answered' },
        ],
        correctAnswerId: 'B', // Future passive
      },
    ],
  },
  {
    id: 'test2',
    title: 'Mock Test 2',
    topic: 'The Time Capsule',
    passage: `Last week, students at Northwood High School made an amazing discovery. While they (1) _______ trees in the school garden, they hit something hard with their shovels. It was a metal box!

The box was old and rusty. It was clearly a time capsule that (2) _______ buried there many years ago. When the teacher opened it, they found photos, letters, and a newspaper from 1950.

One letter was very special. It (3) _______ by a former student named Alice. In the letter, she described how the school (4) _______ at that time. She hoped that the box would be found by future students.

Since the discovery, the items (5) _______ in the school library for everyone to see. The principal says that a new time capsule (6) _______ next month to continue the tradition.`,
    questions: [
      {
        id: 1,
        options: [
          { id: 'A', text: 'plant' },
          { id: 'B', text: 'were planting' },
          { id: 'C', text: 'have planted' },
          { id: 'D', text: 'are planting' },
        ],
        correctAnswerId: 'B', // Past continuous interrupted action
      },
      {
        id: 2,
        options: [
          { id: 'A', text: 'has been' },
          { id: 'B', text: 'was' },
          { id: 'C', text: 'had been' },
          { id: 'D', text: 'is being' },
        ],
        correctAnswerId: 'C', // Past perfect passive (happened before finding)
      },
      {
        id: 3,
        options: [
          { id: 'A', text: 'wrote' },
          { id: 'B', text: 'had written' },
          { id: 'C', text: 'was writing' },
          { id: 'D', text: 'had been written' },
        ],
        correctAnswerId: 'D', // Passive voice required in past context
      },
      {
        id: 4,
        options: [
          { id: 'A', text: 'looked' },
          { id: 'B', text: 'was looked' },
          { id: 'C', text: 'is looking' },
          { id: 'D', text: 'has looked' },
        ],
        correctAnswerId: 'A', // State verb simple past
      },
      {
        id: 5,
        options: [
          { id: 'A', text: 'keep' },
          { id: 'B', text: 'have kept' },
          { id: 'C', text: 'have been kept' },
          { id: 'D', text: 'are keeping' },
        ],
        correctAnswerId: 'C', // Present perfect passive (Since...)
      },
      {
        id: 6,
        options: [
          { id: 'A', text: 'will bury' },
          { id: 'B', text: 'will be buried' },
          { id: 'C', text: 'is buried' },
          { id: 'D', text: 'buries' },
        ],
        correctAnswerId: 'B', // Future passive
      },
    ],
  },
];