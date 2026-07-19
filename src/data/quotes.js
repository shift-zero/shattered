const quotes = [
  // The Way of Kings
  { quote: "The most important step a man can take. It's not the first one, is it? It's the next one. Always the next step.", speaker: "Dalinar Kholin", book: "Oathbringer" },
  { quote: "Life before death. Strength before weakness. Journey before destination.", speaker: "The Immortal Words", book: "The Way of Kings" },
  { quote: "The purpose of a storyteller is not to tell you how to think, but to give you questions to think upon.", speaker: "Hoid", book: "The Way of Kings" },
  { quote: "Sometimes a hypocrite is nothing more than a man in the process of changing.", speaker: "Dalinar Kholin", book: "Oathbringer" },
  { quote: "I will take responsibility for what I have done. If I must fall, I will rise each time a better man.", speaker: "Dalinar Kholin", book: "Oathbringer" },
  { quote: "The question is not whether you will love, hurt, dream, and die. It is what you will love, why you will hurt, when you will dream, and how you will die. This is your choice. You cannot pick the destination, only the path.", speaker: "Hoid", book: "The Way of Kings" },

  // Words of Radiance
  { quote: "Honor is dead. But I'll see what I can do.", speaker: "Kaladin Stormblessed", book: "Words of Radiance" },
  { quote: "The most important words a man can say are, 'I will do better.' These are not the most important words any man can say. I am a man, and they are what I needed.", speaker: "Kaladin Stormblessed", book: "Oathbringer" },
  { quote: "I am a stick.", speaker: "Shallan's Illusion", book: "Words of Radiance" },
  { quote: "Accept the pain, but don't accept that you deserved it.", speaker: "Dalinar Kholin", book: "Oathbringer" },

  // Mistborn
  { quote: "There's always another secret.", speaker: "Kelsier", book: "Mistborn: The Final Empire" },
  { quote: "Belief is not about what's true. It's about what you can make true.", speaker: "Kelsier", book: "Mistborn: The Final Empire" },
  { quote: "The hero of ages, they said. The one who will save the world. But they had it wrong. She didn't save the world. She remade it.", speaker: "Sazed", book: "The Hero of Ages" },
  { quote: "The best lie, the one that's easiest to believe, is the one you want to be true.", speaker: "Breeze", book: "Mistborn: The Well of Ascension" },
  { quote: "I think I'm ready to trust you now. I think I'm ready to trust you with everything.", speaker: "Vin", book: "Mistborn: The Final Empire" },
  { quote: "What do you want? \n To be free. \n Free to do what? \n To... to be something.", speaker: "Vin & Kelsier", book: "Mistborn: The Final Empire" },

  // Elantris
  { quote: "There's always a third option. You just have to be willing to see it.", speaker: "Raoden", book: "Elantris" },
  { quote: "True confidence is quiet. Insecurity is loud.", speaker: "Hrathen", book: "Elantris" },

  // Warbreaker
  { quote: "I have no time for those who claim evil must exist so that good may be appreciated. That's the excuse of a monster.", speaker: "Lightsong", book: "Warbreaker" },
  { quote: "Our breath is our life. And life is precious. But sometimes, the most precious thing you can do with life is to give it away.", speaker: "Vasher", book: "Warbreaker" },
  { quote: "Why are you so interested in the world of the dead? \n Because I'm not ready to join it.", speaker: "Siri & Lightsong", book: "Warbreaker" },

  // Rhythm of War
  { quote: "Sometimes the best way to help someone is just to be there.", speaker: "Kaladin Stormblessed", book: "Rhythm of War" },
  { quote: "You recognize that what you feel isn't what is real. That is the first step.", speaker: "Kaladin Stormblessed", book: "Rhythm of War" },

  // The Way of Kings - Additional
  { quote: "To lack the ability to control your own emotions is to be something less than human.", speaker: "Jasnah Kholin", book: "The Way of Kings" },
  { quote: "Expectations were like fine pottery. The harder you held them, the more likely they were to crack.", speaker: "Kaladin Stormblessed", book: "The Way of Kings" },
  { quote: "A man's emotions are what define him, and control is the hallmark of true strength. To lack feeling is to be dead, but to act on every feeling is to be a child.", speaker: "Jasnah Kholin", book: "The Way of Kings" },
  { quote: "We follow the codes not because they bring victory, but because they are right.", speaker: "Dalinar Kholin", book: "The Way of Kings" },

  // Oathbringer
  { quote: "I raise my hand not to strike, but to heal. I will not lift it in hatred, but in love. I will not take a life. I will save. I am a protector.", speaker: "Lirin", book: "Oathbringer" },
  { quote: "The world isn't run by weapons anymore, Dalinar. It's run by money. And trade. And passion for a fine brew.", speaker: "Sebarial", book: "Oathbringer" },
  { quote: "I will not submit to the darkness. I will not bow to the inevitable. I will not hide from the enemy. I will not be silent. I will not be still. I will not be broken.", speaker: "Dalinar Kholin", book: "Oathbringer" },

  // The Lost Metal
  { quote: "There is always a choice. And sometimes the most heroic thing you can do is walk away.", speaker: "Waxillium Ladrian", book: "The Lost Metal" },
  { quote: "Heroes don't belong in times of peace. They belong in times of conflict. But we need them anyway. We need them to remind us what we can be.", speaker: "Marasi Colms", book: "The Lost Metal" },

  // Yumi and the Nightmare Painter
  { quote: "The best art isn't about perfection. It's about honesty.", speaker: "Hoid / Painter", book: "Yumi and the Nightmare Painter" },
  { quote: "Good stories don't give you answers. They give you better questions.", speaker: "Hoid", book: "Yumi and the Nightmare Painter" },

  // Tress of the Emerald Sea
  { quote: "The most important thing about being a pirate is that you always get caught. Eventually. But what matters is what you do between now and then.", speaker: "Hoid", book: "Tress of the Emerald Sea" },
  { quote: "Sometimes the universe tests you in ways you don't expect. And sometimes it just wants to see if you have a sense of humor.", speaker: "Hoid", book: "Tress of the Emerald Sea" },

  // Sunlit Man
  { quote: "To be alive is to keep moving, even when you don't know where you're going.", speaker: "Sigzil / Nomad", book: "The Sunlit Man" },

  // General
  { quote: "I have been forged in the fires of my own failures, hammered on the anvil of my own choices, and quenched in the tears of my own regrets. And I am stronger for it.", speaker: "Dalinar Kholin", book: "Oathbringer" },
  { quote: "There is no ending. Only a new beginning.", speaker: "Sazed", book: "Mistborn: Secret History" },
  { quote: "The ending of the world is just the beginning of a new one.", speaker: "Harmony", book: "The Bands of Mourning" },
];

module.exports = quotes;
