/**
 * Interface for a detailed game rule entry.
 */
interface GameRule {
  title: string;
  sections: {
    heading: string;
    points: string[];
  }[];
}

/**
 * Comprehensive, beginner-friendly pool & snooker rules.
 * Each rule is written to be digestible for both casual players and learners.
 */
export const GameRules: Record<string, GameRule> = {
  "8-Ball Pool": {
    title: "Standard 8-Ball Pool Rules ",
    sections: [
      {
        heading: "Overview & Objective",
        points: [
          "8-Ball Pool is played with a cue ball (white) and 15 object balls numbered 1 through 15.",
          "The balls numbered 1–7 are called *Solids* and 9–15 are *Stripes*.",
          "The main goal: pocket all the balls from your assigned group (either Solids or Stripes), then legally pocket the 8-ball to win.",
          "The 8-ball must always be the **last** ball potted.",
        ],
      },
      {
        heading: "Game Setup & Breaking",
        points: [
          "Balls are racked in a triangle with the 8-ball in the center, the first ball (any) on the foot spot, and a solid and stripe in each back corner.",
          "The breaking player strikes the racked balls from behind the head string.",
          "A legal break requires at least **four balls** to hit the rails, or one ball to be pocketed.",
          "If the 8-ball is potted on the break, the breaker may choose to re-rack or have it spotted and continue.",
        ],
      },
      {
        heading: "Choosing Groups (Solids or Stripes)",
        points: [
          "After the break, the table is ‘open’ — meaning no group is yet assigned.",
          "The first player to legally pocket a called ball determines their group (Solids or Stripes).",
          "Once groups are set, each player must continue pocketing balls from their group before targeting the 8-ball.",
        ],
      },
      {
        heading: "Calling the Shot",
        points: [
          "In casual play, obvious shots do not need to be called. In formal matches, each shot should be called (object ball + pocket).",
          "You do not need to describe cushions or incidental contacts unless required by the referee.",
        ],
      },
      {
        heading: "Fouls & Loss of Turn",
        points: [
          "Failing to hit your own group first.",
          "Pocketing the cue ball (scratch).",
          "Failing to hit any ball or drive one to a rail after contact.",
          "Jumping the cue ball off the table.",
          "After a foul, the opponent receives **ball in hand** anywhere on the table.",
        ],
      },
      {
        heading: "Winning and Losing",
        points: [
          "To win: legally pocket the 8-ball after all your group balls are down.",
          "You lose if you pocket the 8-ball early, jump it off the table, or foul while pocketing it.",
          "Games may also end in a re-spot or re-rack under mutual agreement in league rules.",
        ],
      },
    ],
  },

  "9-Ball Pool": {
    title: "Standard 9-Ball Pool Rules — Step-by-Step Guide",
    sections: [
      {
        heading: "Game Concept",
        points: [
          "9-Ball is played with balls numbered 1 through 9 and a cue ball.",
          "Players must always hit the **lowest-numbered** ball on the table first, but can legally win by pocketing the 9-ball at any time through a legal shot.",
          "This makes the game fast, tactical, and aggressive.",
        ],
      },
      {
        heading: "Rack & Break",
        points: [
          "Balls are racked in a diamond shape, with the 1-ball at the front, the 9-ball in the center, and the rest placed randomly.",
          "A legal break must cause at least **four balls** to hit rails or one to be pocketed.",
          "If the 9-ball is pocketed on the break, the player wins automatically (except in some league rules where it is spotted and play continues).",
        ],
      },
      {
        heading: "Legal Shot Requirements",
        points: [
          "On every shot, the cue ball must first contact the lowest-numbered ball.",
          "After contact, either a ball must be pocketed or any ball must hit a rail.",
          "Failing to do so is a foul, giving the opponent **ball in hand**.",
        ],
      },
      {
        heading: "Push Out (Special Move After the Break)",
        points: [
          "Immediately after a legal break, the next player can declare a ‘push out’.",
          "In a push out, the cue ball does not need to contact any ball or rail.",
          "After the push out, the opponent can choose to shoot from the new position or pass it back.",
        ],
      },
      {
        heading: "Common Fouls",
        points: [
          "Cue ball scratch or off-table.",
          "Not hitting the lowest ball first.",
          "No rail contact after impact.",
          "Three consecutive fouls results in a **loss of game**.",
        ],
      },
      {
        heading: "Winning",
        points: [
          "You win the rack if you legally pocket the 9-ball on any shot.",
          "Matches are typically best-of formats (e.g., race to 5 or 7 games).",
        ],
      },
    ],
  },

  Snooker: {
    title: "Complete Snooker Rules ",
    sections: [
      {
        heading: "What is Snooker?",
        points: [
          "Snooker is a cue sport played on a larger table (12ft × 6ft) with smaller pockets than pool.",
          "It uses 22 balls: one white cue ball, 15 reds (worth 1 point each), and six colors (Yellow 2, Green 3, Brown 4, Blue 5, Pink 6, Black 7).",
          "The objective is to score more points than your opponent by potting balls in the correct sequence.",
        ],
      },
      {
        heading: "Basic Play Sequence",
        points: [
          "The player must alternate between potting a **red** and then a **color**.",
          "Each red remains in the pocket once potted.",
          "After potting a color, that ball is re-spotted to its original position until all reds are cleared.",
          "Once all reds are gone, players must pot the colors in order: Yellow → Green → Brown → Blue → Pink → Black.",
        ],
      },
      {
        heading: "Scoring System",
        points: [
          "Red = 1 point, Yellow = 2, Green = 3, Brown = 4, Blue = 5, Pink = 6, Black = 7.",
          "Points are added for each ball potted.",
          "The player with the most total points when all balls are gone wins the frame.",
        ],
      },
      {
        heading: "Fouls & Penalties",
        points: [
          "A foul occurs if you fail to hit the correct ball, pot the cue ball, or miss completely.",
          "The opponent gains between **4 and 7 penalty points**, depending on the value of the ball involved.",
          "If a player leaves the opponent in a ‘snooker’ (hidden cue ball view), the opponent may call a ‘foul and a miss’ — the shot may then be replayed.",
        ],
      },
      {
        heading: "Winning a Frame",
        points: [
          "When all balls are gone, the player with the highest score wins the frame.",
          "Matches are decided over several frames (e.g., best of 11 or best of 19).",
          "In professional play, strategy and positional play are as crucial as potting.",
        ],
      },
      {
        heading: "Beginner Tips",
        points: [
          "Focus on cue-ball control — it’s often more important than potting itself.",
          "Learn to play ‘safety shots’ to leave your opponent in a tough position.",
          "Study break building: stringing together Red-Color sequences efficiently is key.",
        ],
      },
    ],
  },

  "Straight Pool (14.1 Continuous)": {
    title: "14.1 Continuous Pool — Rules Explained ",
    sections: [
      {
        heading: "Game Objective",
        points: [
          "The goal is simple: score points by calling and pocketing balls — any ball can be targeted.",
          "Each legal, called shot earns **1 point**.",
          "Games are usually played to a set total, such as 100 or 150 points.",
        ],
      },
      {
        heading: "Rack & Gameplay Flow",
        points: [
          "All 15 balls are racked with the apex ball on the foot spot.",
          "After a legal break, players call and pocket any ball they wish.",
          "When only one object ball remains on the table, the other 14 balls are re-racked — the player must use the last ball to break open the new rack.",
        ],
      },
      {
        heading: "Scoring & Strategy",
        points: [
          "Every pocketed, called ball = 1 point.",
          "The game continues continuously — players maintain turns as long as they keep legally pocketing called balls.",
          "Positioning the cue ball to break open the next rack is key to keeping long ‘runs’.",
        ],
      },
      {
        heading: "Fouls",
        points: [
          "Failing to hit a ball or a rail after contact.",
          "Scratching (cue ball pocketed).",
          "Three consecutive fouls result in a **15-point penalty**.",
        ],
      },
      {
        heading: "Winning",
        points: [
          "The first player to reach the agreed total (e.g., 150 points) wins.",
          "Straight Pool rewards precision, foresight, and continuous cue-ball control more than speed.",
        ],
      },
    ],
  },
};
