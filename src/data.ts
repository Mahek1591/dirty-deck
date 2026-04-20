export interface Card {
  id: string;
  category: string;
  description: string;
}

export const CARDS: Card[] = [
  // Condition Cards
  { id: 'c1', category: 'Condition', description: "One partner must remain completely silent (no words, only sounds) until you reach Base 3." },
  { id: 'c2', category: 'Condition', description: "One partner must wear a blindfold for the duration of Base 1 and Base 2." },
  { id: 'c3', category: 'Condition', description: "One partner is forbidden from using their hands until the other gives them permission." },
  { id: 'c4', category: 'Condition', description: "Whatever one partner does to the other, the recipient must 'echo' back immediately after." },
  { id: 'c5', category: 'Condition', description: "Set a timer for 5 minutes between every card drawn to maximize the anticipation." },

  // Base 1: Tease
  { id: 'b1-1', category: 'Base 1: Tease', description: "Whisper the most 'not-safe-for-work' thing you want to do tonight directly into your partner's ear." },
  { id: 'b1-2', category: 'Base 1: Tease', description: "Use only your fingertips (or a piece of fabric) to trace the outline of your partner’s lips and jawline." },
  { id: 'b1-3', category: 'Base 1: Tease', description: "Maintain eye contact for 60 seconds without blinking or looking away. The first to break focus loses a piece of clothing." },
  { id: 'b1-4', category: 'Base 1: Tease', description: "Spend a full minute breathing in your partner's scent at their neck. Don't kiss yet—just breathe." },
  { id: 'b1-5', category: 'Base 1: Tease', description: "Blow a gentle stream of warm air onto a sensitive spot (neck, inner wrist, or behind the ear)." },

  // Base 2: Foreplay
  { id: 'b2-1', category: 'Base 2: Foreplay', description: "Use your lips to 'map out' a path from your partner's collarbone down to their navel. No hands allowed." },
  { id: 'b2-2', category: 'Base 2: Foreplay', description: "Find a 'fleshy' spot (shoulder, thigh, or earlobe) and give it a playful, gentle nibble." },
  { id: 'b2-3', category: 'Base 2: Foreplay', description: "Take your partner's hands and place them exactly where you want to be touched right now." },
  { id: 'b2-4', category: 'Base 2: Foreplay', description: "Kiss every inch of your partner's face, but strictly avoid their lips." },
  { id: 'b2-5', category: 'Base 2: Foreplay', description: "Choose one area of your partner's body that is 'off-limits' for the next 5 minutes." },

  // Base 3: Intimacy
  { id: 'b3-1', category: 'Base 3: Intimacy', description: "Remove one piece of your partner’s clothing using only your teeth." },
  { id: 'b3-2', category: 'Base 3: Intimacy', description: "Guide your partner’s hand under your clothes to a spot that feels particularly sensitive right now." },
  { id: 'b3-3', category: 'Base 3: Intimacy', description: "Use a small amount of drink, honey, or just your tongue to 'taste' a specific part of your partner’s skin." },
  { id: 'b3-4', category: 'Base 3: Intimacy', description: "Tell your partner exactly how to touch you for the next 60 seconds (speed, pressure, and location)." },
  { id: 'b3-5', category: 'Base 3: Intimacy', description: "Spend 3 minutes focusing entirely on your partner's most sensitive zones using only your mouth." },

  // Base 4: Peak
  { id: 'b4-1', category: 'Base 4: Peak', description: "You take the lead. Choose your favorite position and dictate the pace for the next few minutes." },
  { id: 'b4-2', category: 'Base 4: Peak', description: "Start in one position, but mid-way through, your partner must choose a transition to a completely different one." },
  { id: 'b4-3', category: 'Base 4: Peak', description: "Every time your partner does something you love, you have to describe exactly how it feels out loud." },
  { id: 'b4-4', category: 'Base 4: Peak', description: "One partner remains completely still while the other does all the 'work' to reach the finish line." },
  { id: 'b4-5', category: 'Base 4: Peak', description: "After the main event, spend 5 minutes in a 'cooldown' of intense cuddling and whispered compliments." },

  // Punishment
  { id: 'p1', category: 'Punishment', description: "Immediately stop what you are doing and spend 3 minutes performing a '1st Base' action of your partner’s choice to reset the mood." },
  { id: 'p2', category: 'Punishment', description: "Remain perfectly still and silent for the next 2 minutes while your partner explores your body. No reacting or moving." },
  { id: 'p3', category: 'Punishment', description: "Remove one item of clothing immediately. If already undressed, your partner chooses a physical challenge (e.g., 10 'spicy' pushups)." },
  { id: 'p4', category: 'Punishment', description: "You lose your 'veto' power for the next card drawn. Follow it exactly as your partner dictates." },
  { id: 'p5', category: 'Punishment', description: "Your hands must stay flat on the surface behind your head for the next two rounds. You can only use your lips and tongue." },
];
