/**
 * Learning content data for DiscussLearn:
 * - examples: Annotated discussion text samples with structure parts and vocab tooltips
 * - words: Vocabulary flashcards [term, partOfSpeech, translation, example]
 * - quizQuestions: Quiz items [question, options, correctIndex, explanation]
 */
window.DiscussLearnData = {
  examples: [
    {
      id: "meat",
      shortLabel: "1. Eating Less Meat",
      title: "Should People Eat Less Meat?",
      subtitle: "Example 1 · Food & Methane",
      sections: [
        {
          label: "Issue",
          tone: "t1",
          parts: [
            "Raising farm animals produces ",
            { word: "greenhouse gases", meaning: "gas rumah kaca" },
            " such as methane. Because of this, some people think that eating less meat is a good way to reduce our carbon footprint. However, the idea is not accepted by everyone."
          ]
        },
        {
          label: "Arguments For",
          tone: "t2",
          parts: [
            { word: "Supporters", meaning: "pendukung" },
            " argue that less meat means fewer farms, so fewer ",
            { word: "emissions", meaning: "emisi" },
            " are released into the air. Moreover, plant-based meals are often cheaper and can be healthy."
          ]
        },
        {
          label: "Arguments Against",
          tone: "t3",
          parts: [
            "On the other hand, ",
            { word: "opponents", meaning: "penentang" },
            " claim that meat is an important source of protein for many families. In addition, many farmers earn their living from livestock, so a sudden change might cause job losses."
          ]
        },
        {
          label: "Conclusion",
          tone: "t1",
          parts: [
            "In conclusion, eating less meat can help the environment, but the change should be made slowly. People can start with one meat-free day each week."
          ]
        }
      ]
    },
    {
      id: "cars",
      shortLabel: "2. Car-Free Cities",
      title: "Should Private Cars Be Banned from City Centers?",
      subtitle: "Example 2 · Urban Transport",
      sections: [
        {
          label: "Issue",
          tone: "t1",
          parts: [
            "Traffic jams in big cities produce large amounts of ",
            { word: "carbon dioxide", meaning: "karbon dioksida" },
            " every day. To lower urban carbon footprints, some city leaders suggest banning private cars from city centers. Nevertheless, this proposal causes strong debate among citizens."
          ]
        },
        {
          label: "Arguments For",
          tone: "t2",
          parts: [
            "Those who agree point out that fewer cars mean cleaner air and safer streets for pedestrians. Furthermore, when public transport ",
            { word: "is improved", meaning: "ditingkatkan (pasif)" },
            ", buses and trains can carry more people while using less fuel per person."
          ]
        },
        {
          label: "Arguments Against",
          tone: "t3",
          parts: [
            "On the other hand, ",
            { word: "critics", meaning: "pengkritik" },
            " argue that banning cars is unfair to workers who live far from train stations. In addition, local shop owners worry that fewer drivers will visit their stores, whereas deliveries may become more expensive."
          ]
        },
        {
          label: "Conclusion",
          tone: "t1",
          parts: [
            "To sum up, limiting private cars can reduce city emissions, although a total ban may create daily difficulties. Cities should expand reliable ",
            { word: "public transit", meaning: "transportasi umum" },
            " first before restricting cars."
          ]
        }
      ]
    },
    {
      id: "plastics",
      shortLabel: "3. School Plastics",
      title: "Should Schools Ban Single-Use Plastics Completely?",
      subtitle: "Example 3 · School Waste & Energy",
      sections: [
        {
          label: "Issue",
          tone: "t1",
          parts: [
            "Single-use plastics such as bottles and food wrappers are made from ",
            { word: "fossil fuels", meaning: "bahan bakar fosil" },
            ". When they are burned or thrown away, extra greenhouse gases are released. Because of this, many schools consider banning single-use plastics, although not everyone supports a strict rule."
          ]
        },
        {
          label: "Arguments For",
          tone: "t2",
          parts: [
            "Supporters believe that a plastic ban teaches students ",
            { word: "sustainable", meaning: "berkelanjutan" },
            " habits early in life. Moreover, reusable bottles and lunch boxes can be washed and used for years, so less energy is wasted in factories."
          ]
        },
        {
          label: "Arguments Against",
          tone: "t3",
          parts: [
            "However, some parents and canteen sellers claim that reusable containers are costlier at first and take extra time to clean. Meanwhile, certain packed foods need safe wrapping so they stay ",
            { word: "hygienic", meaning: "higienis" },
            " and do not spoil."
          ]
        },
        {
          label: "Conclusion",
          tone: "t1",
          parts: [
            "In conclusion, reducing plastic at school is a smart step to shrink our carbon footprint, yet a sudden total ban might be hard for canteens. Schools can start by providing water ",
            { word: "refill stations", meaning: "stasiun isi ulang" },
            " and encouraging reusable items."
          ]
        }
      ]
    }
  ],

  words: [
    ["Carbon footprint", "noun", "Jejak karbon", "Flying increases your carbon footprint."],
    ["Greenhouse gas", "noun", "Gas rumah kaca", "Methane is a greenhouse gas."],
    ["Emission", "noun", "Emisi", "Cars cause carbon emissions."],
    ["Renewable", "adjective", "Terbarukan", "Solar power is a renewable energy."],
    ["Reduce", "verb", "Mengurangi", "We can reduce waste at home."],
    ["Supporter", "noun", "Pendukung", "Supporters say the plan is useful."],
    ["Opponent", "noun", "Penentang", "Opponents say it costs too much."],
    ["Argue", "verb", "Berpendapat", "Some experts argue that trains are cleaner."],
    ["Claim", "verb", "Mengklaim", "Critics claim the plan is unfair."],
    ["However", "connective", "Namun", "However, many people disagree."],
    ["Whereas", "connective", "Sedangkan", "Cars pollute, whereas bikes do not."],
    ["Nevertheless", "connective", "Meskipun begitu", "It is slow. Nevertheless, it is clean."],
    ["Fossil fuel", "noun", "Bahan bakar fosil", "Burning fossil fuels releases greenhouse gases."],
    ["Sustainable", "adjective", "Berkelanjutan", "Reusable items support sustainable school habits."],
    ["Critic", "noun", "Pengkritik", "Critics argue the car ban hurts small shops."],
    ["Public transit", "noun", "Transportasi umum", "Reliable public transit helps reduce city traffic."]
  ],

  quizQuestions: [
    [
      "Which description best shows how a writer keeps a discussion text balanced?",
      [
        "By stating the writer’s personal agreement in the opening sentence",
        "By presenting supporting and opposing reasons fairly before concluding",
        "By proving that one side is completely wrong using scientific facts",
        "By listing only arguments that support reducing carbon footprints"
      ],
      1,
      "A discussion text presents two or more points of view (for and against) in a balanced way before reaching a conclusion."
    ],
    [
      "Why does a discussion text avoid taking a strong side at the beginning?",
      [
        "So readers can weigh both views and judge the issue themselves",
        "Because discussion texts only report past events without opinions",
        "Because the writer is not allowed to give any advice at the end",
        "So the issue paragraph stays shorter than one sentence"
      ],
      0,
      "By not taking a side early, the text lets readers consider both supporting and opposing arguments first."
    ],
    [
      "Read this excerpt: “Many cities promote e-bikes to cut traffic emissions. Yet some residents question whether new bike lanes will worsen congestion.” Which part of a discussion text is this?",
      [
        "Arguments for",
        "Arguments against",
        "Issue",
        "Conclusion"
      ],
      2,
      "It introduces the topic and signals that there are two opposing views without taking a side yet — that is the Issue."
    ],
    [
      "In an essay on carbon taxes, paragraph 2 lists three environmental benefits, while paragraph 4 says: “Although green taxes cut waste, high upfront fees would burden small households too heavily right now.” What is the writer’s final position?",
      [
        "The writer fully backs immediate carbon taxes because they appeared first.",
        "The writer stays completely silent and offers no stance at all.",
        "The writer agrees only with paragraph 2 and rejects paragraph 4.",
        "The writer cautions against applying high fees immediately."
      ],
      3,
      "The side written first is not automatically the writer’s opinion; the conclusion weighs both sides and advises caution."
    ],
    [
      "Read: “Those who disagree point out that electric buses still rely on coal-generated electricity in some regions.” What function does this sentence serve?",
      [
        "Introducing the topic neutrally in the Issue",
        "Giving an opposing reason in Arguments against",
        "Offering a middle-ground solution in the Conclusion",
        "Listing a supporting benefit in Arguments for"
      ],
      1,
      "Clue words like “those who disagree” signal an opposing viewpoint in Arguments against."
    ],
    [
      "Which sentence is most suitable for the Conclusion of a discussion text on banning plastic bottles at school?",
      [
        "Plastic bottles are made from fossil fuels, which raises global concern.",
        "Supporters argue that reusable tumblers help students build greener habits.",
        "Cutting plastic is helpful, so schools should start gradually by adding refill stations.",
        "Critics claim that canteen sellers need extra time and money to wash containers."
      ],
      2,
      "A conclusion weighs both sides and gives a balanced summary or practical advice."
    ],
    [
      "Complete the sentence: “Electric cars produce zero tailpipe smoke. ________, manufacturing their batteries still consumes energy and metals.”",
      [
        "Although",
        "Whereas",
        "On the other hand",
        "Because"
      ],
      2,
      "“On the other hand” works at the start of a new sentence with a comma. “Although” and “Whereas” join clauses inside one sentence, and “Because” shows cause rather than contrast."
    ],
    [
      "Complete the sentence: “Cycling produces almost no greenhouse gas, ________ short solo car trips release unnecessary CO2.”",
      [
        "whereas",
        "however",
        "nevertheless",
        "moreover"
      ],
      0,
      "“Whereas” connects two contrasting clauses inside one complete sentence."
    ],
    [
      "Complete the sentence: “________ solar panels cost more to install at first, they help households cut electricity bills for years.”",
      [
        "However",
        "Moreover",
        "Nevertheless",
        "Although"
      ],
      3,
      "“Although” introduces a conceding clause before the main clause (“..., they help...”)."
    ],
    [
      "Complete the sentence: “Taking night trains between cities takes longer than flying. ________, it leaves a much smaller carbon footprint per traveler.”",
      [
        "Moreover",
        "In addition",
        "Nevertheless",
        "Therefore"
      ],
      2,
      "The second sentence contrasts positively with the drawback in the first sentence, so “Nevertheless” fits best."
    ],
    [
      "Complete the passive sentence: “Since 2020, thousands of solar panels ________ on school roofs to lower electricity emissions.”",
      [
        "have been installed",
        "have installed",
        "has been installed",
        "were been installed"
      ],
      0,
      "“Thousands of solar panels” is plural and receives the action, so present perfect passive requires “have been installed”."
    ],
    [
      "Complete the passive sentence: “Clean plastic bottles ________ into new fibers instead of being burned in open landfills.”",
      [
        "can recycle",
        "can be recycling",
        "can be recycled",
        "can recycled"
      ],
      2,
      "Modal passive follows the pattern modal + be + V3: “can be recycled”."
    ],
    [
      "Rewrite into passive voice: “Heavy trucks release large amounts of carbon dioxide.”",
      [
        "Large amounts of carbon dioxide is released by heavy trucks.",
        "Large amounts of carbon dioxide are released by heavy trucks.",
        "Large amounts of carbon dioxide were release by heavy trucks.",
        "Large amounts of carbon dioxide are releasing by heavy trucks."
      ],
      1,
      "Simple present passive uses is/am/are + V3; since “large amounts” is plural, “are released” is correct."
    ],
    [
      "Complete the past passive sentence: “Last year, hundreds of mangrove trees ________ along the coast to absorb carbon.”",
      [
        "was planted",
        "were plant",
        "are planted",
        "were planted"
      ],
      3,
      "“Last year” requires simple past passive (was/were + V3), and plural “hundreds of mangrove trees” takes “were planted”."
    ],
    [
      "Complete the recommendation: “To give small canteens enough time to adapt, schools ________ plastic bans gradually rather than overnight.”",
      [
        "should introduces",
        "should introduce",
        "should to introduce",
        "should introducing"
      ],
      1,
      "Modals like “should” are always followed by a base verb (“should introduce”), never “-s”, “to + verb”, or “-ing”."
    ],
    [
      "Read: “Critics claim that raising fuel taxes will hurt rural commuters.” What do the words “critics” and “claim” show together?",
      [
        "An opposing side presenting an arguable statement",
        "A verified scientific measurement of fuel emissions",
        "A supporting argument from people who want higher taxes",
        "The writer’s final decision at the end of the text"
      ],
      0,
      "“Critics” signals the contra side, and “claim” is a saying/thinking verb introducing a debatable opinion."
    ],
    [
      "Complete the sentence: “Every day, factories ________ fossil fuels for energy, while old buses ________ dark smoke into city air.”",
      [
        "burn / release",
        "burns / releases",
        "burned / released",
        "burning / releasing"
      ],
      0,
      "Discussion texts describe general facts in simple present tense; plural generic participants (“factories”, “buses”) take base verbs (“burn”, “release”)."
    ],
    [
      "Which statement is an OPINION rather than a verifiable fact?",
      [
        "Livestock farming releases methane into the atmosphere.",
        "Solar panels convert sunlight directly into electrical energy.",
        "Several major cities operate low-emission zones downtown.",
        "Switching to plant-based school lunches is the fairest way to cut food emissions."
      ],
      3,
      "“The fairest way” expresses a value judgment that cannot be proved by measurement or data alone."
    ],
    [
      "Which statement is a verifiable FACT rather than an opinion?",
      [
        "Everyone ought to stop buying meat by next year.",
        "Greenhouse gases such as methane trap heat in Earth’s atmosphere.",
        "Banning private cars is the smartest policy any mayor can make.",
        "Some people believe that reusable lunch boxes cost too much."
      ],
      1,
      "Heat-trapping by greenhouse gases can be checked through science and data, whereas the other options express beliefs or value judgments."
    ],
    [
      "Complete the sentence: “Replacing disposable bottles with reusable tumblers helps schools build ________ habits that shrink their carbon footprint.”",
      [
        "fossil",
        "opposing",
        "greenhouse",
        "sustainable"
      ],
      3,
      "“Sustainable” means able to be maintained long-term without harming the environment."
    ]
  ]
};
