const COURSES = [
  {
    id: "space",
    subject: "Astronomy",
    title: "The moving sky",
    description: "Discover why the night sky is never quite the same.",
    level: "Beginner",
    art: "space",

    lessons: [
      {
        id: "rotation",
        title: "Why the sky moves",

        intro:
          "Imagine watching the night sky for several hours. " +
          "The stars appear to travel across the sky, even though " +
          "their positions relative to one another barely change.",

        concept:
          "Earth rotates from west to east. Because we are standing " +
          "on that rotating Earth, most celestial objects appear to " +
          "move across the sky from east to west. One rotation " +
          "relative to distant stars takes about 23 hours and " +
          "56 minutes.",

        example:
          "Sit in a rotating chair and slowly turn to the right. " +
          "The room appears to move left. The apparent motion of " +
          "the sky has a similar cause.",

        takeaway:
          "The daily apparent motion of the stars is mainly caused " +
          "by Earth's rotation.",

        question:
          "Why do most stars appear to move westward during the night?",

        options: [
          "Earth rotates eastward",
          "All stars orbit Earth once a day",
          "The Moon pulls the stars westward"
        ],

        answer: 0,

        explanation:
          "Earth turns eastward, making the distant sky appear to " +
          "move in the opposite direction."
      },

      {
        id: "seasons",
        title: "The reason for seasons",

        intro:
          "Summer and winter are not primarily caused by changes " +
          "in Earth's distance from the Sun.",

        concept:
          "Earth's rotational axis is tilted by about 23.4 degrees " +
          "relative to the perpendicular to its orbital plane. " +
          "As Earth orbits the Sun, each hemisphere alternately " +
          "receives longer days and more direct sunlight.",

        example:
          "Shine a flashlight straight onto a sheet of paper. " +
          "Then tilt the beam. The tilted light covers a larger " +
          "area, spreading the available energy more thinly.",

        takeaway:
          "Axial tilt changes sunlight intensity and day length, " +
          "producing the seasons.",

        question:
          "Why can Australia experience summer while Canada experiences winter?",

        options: [
          "Australia is always closer to the Sun",
          "The hemispheres receive different sunlight because of axial tilt",
          "Earth rotates faster in December"
        ],

        answer: 1,

        explanation:
          "When one hemisphere tilts toward the Sun, the other " +
          "tilts away from it."
      },

      {
        id: "moon",
        title: "Understanding lunar phases",

        intro:
          "The Moon does not create its own visible light. " +
          "We see sunlight reflected from its surface.",

        concept:
          "The Sun illuminates approximately half the Moon. " +
          "As the Moon orbits Earth, our viewing angle changes. " +
          "We see different fractions of the illuminated half, " +
          "producing the familiar lunar phases.",

        example:
          "Hold a ball near a lamp in a dark room. Move around " +
          "the ball and notice how the illuminated portion appears " +
          "to change even though the lamp stays in the same place.",

        takeaway:
          "Lunar phases result from changing viewing geometry, " +
          "not ordinarily from Earth's shadow.",

        question:
          "What produces the regular phases of the Moon?",

        options: [
          "Clouds covering different portions of the Moon",
          "Earth's shadow passing over the Moon every week",
          "Changes in our view of the Moon's sunlit half"
        ],

        answer: 2,

        explanation:
          "Earth's shadow produces lunar eclipses. Regular phases " +
          "are caused by the Moon's changing position in its orbit."
      }
    ]
  },

  {
    id: "math",
    subject: "Mathematics",
    title: "Patterns & numbers",
    description: "Build intuition for ratios, sequences and equations.",
    level: "Beginner",
    art: "math",

    lessons: [
      {
        id: "ratio",
        title: "Thinking in ratios",

        intro:
          "A ratio compares quantities by describing their relative sizes.",

        concept:
          "A ratio of 2:3 means that for every two units of one " +
          "quantity, there are three units of another. Multiplying " +
          "both quantities by the same positive number preserves " +
          "the ratio.",

        example:
          "A recipe uses two cups of rice and three cups of water. " +
          "Doubling the recipe requires four cups of rice and six " +
          "cups of water. The ratio is still 2:3.",

        takeaway:
          "Equivalent ratios are created by scaling both quantities " +
          "by the same factor.",

        question:
          "Which ratio is equivalent to 2:3?",

        options: ["4:5", "6:9", "8:10"],

        answer: 1,

        explanation:
          "Multiplying both 2 and 3 by 3 gives 6 and 9."
      },

      {
        id: "sequence",
        title: "Finding a pattern",

        intro:
          "A sequence is an ordered collection of numbers that " +
          "may follow a particular rule.",

        concept:
          "In an arithmetic sequence, the difference between " +
          "consecutive terms is constant. The nth term is " +
          "aₙ = a₁ + (n − 1)d, where d is that difference.",

        example:
          "Consider 3, 7, 11, 15. Each term is four greater than " +
          "the previous term. The tenth term is 3 + 9 × 4 = 39.",

        takeaway:
          "An arithmetic sequence has a constant difference.",

        question:
          "What is the next term in the arithmetic sequence 5, 8, 11, 14?",

        options: ["16", "18", "17"],

        answer: 2,

        explanation:
          "The common difference is three, so the next term is 14 + 3."
      },

      {
        id: "equations",
        title: "Keeping equations balanced",

        intro:
          "An equation says that two expressions represent the same value.",

        concept:
          "To isolate an unknown, apply the same valid operation " +
          "to both sides. Adding or subtracting the same quantity " +
          "preserves equality. Multiplication or division by the " +
          "same nonzero number is also reversible.",

        example:
          "Solve 3x + 5 = 20. Subtract five from both sides " +
          "to get 3x = 15. Divide both sides by three. Therefore x = 5.",

        takeaway:
          "Preserve equality while undoing operations around the unknown.",

        question:
          "What value of x satisfies 4x + 2 = 18?",

        options: ["4", "5", "8"],

        answer: 0,

        explanation:
          "Subtract two to obtain 4x = 16. Dividing by four gives x = 4."
      }
    ]
  },

  {
    id: "nature",
    subject: "Environmental science",
    title: "The living world",
    description: "Explore energy, ecosystems and the water cycle.",
    level: "Beginner",
    art: "nature",

    lessons: [
      {
        id: "energy",
        title: "Energy in ecosystems",

        intro:
          "Every ecosystem depends on a source of energy.",

        concept:
          "In most ecosystems, primary producers capture energy " +
          "from sunlight. Consumers obtain energy by eating other " +
          "organisms. At each transfer, some energy is dispersed " +
          "as heat through biological processes.",

        example:
          "Grass captures sunlight. A rabbit eats grass. A fox " +
          "eats the rabbit. Less energy is available at higher " +
          "levels of this food chain.",

        takeaway:
          "Energy flows through ecosystems and is progressively " +
          "dispersed as heat.",

        question:
          "Why is less energy typically available at higher trophic levels?",

        options: [
          "Energy is created only by predators",
          "Organisms use energy and disperse heat",
          "Plants absorb all available oxygen"
        ],

        answer: 1,

        explanation:
          "Organisms use energy for maintenance, movement and other " +
          "processes, so not all energy transfers to the next level."
      },

      {
        id: "water",
        title: "Following the water cycle",

        intro:
          "The water in a puddle can eventually become part of a cloud.",

        concept:
          "Evaporation changes liquid water into water vapor. " +
          "When moist air cools sufficiently, vapor can condense " +
          "into droplets. Precipitation returns water to Earth's " +
          "surface, where it may flow, infiltrate soil or evaporate again.",

        example:
          "Water droplets form on the outside of a cold glass " +
          "because nearby air cools and water vapor condenses.",

        takeaway:
          "Water continually moves among the atmosphere, surface " +
          "and underground reservoirs.",

        question:
          "Which process changes water vapor into liquid droplets?",

        options: ["Evaporation", "Infiltration", "Condensation"],

        answer: 2,

        explanation:
          "Condensation is the transition from water vapor to liquid water."
      },

      {
        id: "diversity",
        title: "Why diversity matters",

        intro:
          "Biodiversity describes variation in living systems, " +
          "including genetic, species and ecosystem diversity.",

        concept:
          "Different species can contribute different ecological " +
          "functions. In some circumstances, diversity makes " +
          "ecosystem functions more resilient to disturbances " +
          "because species respond differently to changing conditions.",

        example:
          "If several pollinator species visit a meadow, a decline " +
          "in one species may be partly offset by others.",

        takeaway:
          "Biodiversity can support ecosystem resilience, although " +
          "the effect depends on the species and conditions involved.",

        question:
          "How can biodiversity help an ecosystem withstand disturbance?",

        options: [
          "Different species may maintain functions when others decline",
          "It guarantees that disturbances never occur",
          "It removes competition entirely"
        ],

        answer: 0,

        explanation:
          "Species respond differently to environmental changes, " +
          "which can help preserve important ecosystem functions."
      }
    ]
  },

  {
    id: "physics",
    subject: "Physics",
    title: "Waves & motion",
    description: "See how motion, sound and waves fit together.",
    level: "Beginner",
    art: "physics",

    lessons: [
      {
        id: "speed",
        title: "Measuring motion",

        intro:
          "Speed describes how rapidly distance is covered.",

        concept:
          "Average speed equals total distance divided by elapsed " +
          "time. Velocity is different: it includes direction and " +
          "uses displacement rather than total distance.",

        example:
          "A cyclist travels 30 kilometers in two hours. " +
          "The average speed is 30 ÷ 2 = 15 kilometers per hour.",

        takeaway:
          "Average speed = total distance ÷ total elapsed time.",

        question:
          "A runner covers 400 meters in 80 seconds. What is the average speed?",

        options: ["4 m/s", "5 m/s", "8 m/s"],

        answer: 1,

        explanation:
          "Divide 400 meters by 80 seconds to obtain 5 meters per second."
      },

      {
        id: "frequency",
        title: "Frequency and wavelength",

        intro:
          "A repeating wave can be described by its frequency " +
          "and wavelength.",

        concept:
          "Frequency is the number of cycles passing a point each " +
          "second. Wavelength is the distance between consecutive " +
          "points in the same phase. For a periodic traveling wave, " +
          "speed equals frequency multiplied by wavelength.",

        example:
          "A wave with a frequency of 4 Hz and a wavelength of " +
          "3 meters travels at 12 meters per second.",

        takeaway:
          "Wave speed = frequency × wavelength.",

        question:
          "A wave has frequency 5 Hz and wavelength 2 meters. What is its speed?",

        options: ["2.5 m/s", "7 m/s", "10 m/s"],

        answer: 2,

        explanation:
          "Multiply five cycles per second by two meters per cycle."
      },

      {
        id: "sound",
        title: "How sound travels",

        intro:
          "Sound is a mechanical disturbance that travels through matter.",

        concept:
          "In air, sound commonly travels as alternating regions " +
          "of compression and rarefaction. Air particles oscillate " +
          "around their local positions as the disturbance passes.",

        example:
          "A vibrating speaker pushes and pulls nearby air. " +
          "That disturbance travels outward until it reaches your ears.",

        takeaway:
          "Sound requires a material medium and cannot propagate " +
          "through an ideal vacuum.",

        question:
          "Why cannot ordinary sound travel through a vacuum?",

        options: [
          "There are no particles to carry the mechanical disturbance",
          "Sound waves become visible",
          "The frequency becomes too large"
        ],

        answer: 0,

        explanation:
          "Mechanical waves need matter through which their disturbances " +
          "can propagate."
      }
    ]
  }
];
