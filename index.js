function gameObject() {
  return {
    home: {
      teamName: "Brooklyn Nets",
      colors: ["Black", "White"],
      players: {
        "Alan Anderson": {
          number: 0,
          shoe: 16,
          points: 22,
          rebounds: 12,
          assists: 12,
          steals: 3,
          blocks: 1,
          slamDunks: 1,
        },
        "Reggie Evans": {
          number: 30,
          shoe: 14,
          points: 12,
          rebounds: 12,
          assists: 12,
          steals: 12,
          blocks: 12,
          slamDunks: 7,
        },
        "Brook Lopez": {
          number: 11,
          shoe: 17,
          points: 17,
          rebounds: 19,
          assists: 10,
          steals: 3,
          blocks: 1,
          slamDunks: 15,
        },
        "Mason Plumlee": {
          number: 1,
          shoe: 19,
          points: 26,
          rebounds: 11,
          assists: 6,
          steals: 3,
          blocks: 8,
          slamDunks: 5,
        },
        "Jason Terry": {
          number: 31,
          shoe: 15,
          points: 19,
          rebounds: 2,
          assists: 2,
          steals: 4,
          blocks: 11,
          slamDunks: 1,
        },
      },
    },
    away: {
      teamName: "Charlotte Hornets",
      colors: ["Turquoise", "Purple"],
      players: {
        "Jeff Adrien": {
          number: 4,
          shoe: 18,
          points: 10,
          rebounds: 1,
          assists: 1,
          steals: 2,
          blocks: 7,
          slamDunks: 2,
        },
        "Bismack Biyombo": {
          number: 0,
          shoe: 16,
          points: 12,
          rebounds: 4,
          assists: 7,
          steals: 7,
          blocks: 15,
          slamDunks: 10,
        },
        "DeSagna Diop": {
          number: 2,
          shoe: 14,
          points: 24,
          rebounds: 12,
          assists: 12,
          steals: 4,
          blocks: 5,
          slamDunks: 5,
        },
        "Ben Gordon": {
          number: 8,
          shoe: 15,
          points: 33,
          rebounds: 3,
          assists: 2,
          steals: 1,
          blocks: 1,
          slamDunks: 0,
        },
        "Brendan Haywood": {
          number: 33,
          shoe: 15,
          points: 6,
          rebounds: 12,
          assists: 12,
          steals: 22,
          blocks: 5,
          slamDunks: 12,
        },
      },
    },
  };
}

function numPointsScored(playerName) {
  const game = gameObject();
  for (const side of Object.values(game)) {
    if (side.players[playerName]) {
      return side.players[playerName].points;
    }
  }
}

function shoeSize(playerName) {
  const game = gameObject();
  for (const side of Object.values(game)) {
    if (side.players[playerName]) {
      return side.players[playerName].shoe;
    }
  }
}

function teamColors(teamName) {
  const game = gameObject();
  for (const side of Object.values(game)) {
    if (side.teamName === teamName) {
      return side.colors;
    }
  }
}

function teamNames() {
  const game = gameObject();
  return Object.values(game).map((side) => side.teamName);
}

function playerNumbers(teamName) {
  const game = gameObject();
  for (const side of Object.values(game)) {
    if (side.teamName === teamName) {
      return Object.values(side.players).map((player) => player.number);
    }
  }
}

function playerStats(playerName) {
  const game = gameObject();
  for (const side of Object.values(game)) {
    if (side.players[playerName]) {
      return side.players[playerName];
    }
  }
}

function bigShoeRebounds() {
  const game = gameObject();
  let maxShoe = 0;
  let rebounds = 0;
  for (const side of Object.values(game)) {
    for (const player of Object.values(side.players)) {
      if (player.shoe > maxShoe) {
        maxShoe = player.shoe;
        rebounds = player.rebounds;
      }
    }
  }
  return rebounds;
}

function mostPointsScored() {
  const game = gameObject();
  let topPlayer = "";
  let topPoints = 0;
  for (const side of Object.values(game)) {
    for (const [name, player] of Object.entries(side.players)) {
      if (player.points > topPoints) {
        topPoints = player.points;
        topPlayer = name;
      }
    }
  }
  return topPlayer;
}

function winningTeam() {
  const game = gameObject();
  let topTeam = "";
  let topPoints = 0;
  for (const side of Object.values(game)) {
    const total = Object.values(side.players).reduce(
      (sum, p) => sum + p.points,
      0
    );
    if (total > topPoints) {
      topPoints = total;
      topTeam = side.teamName;
    }
  }
  return topTeam;
}

function playerWithLongestName() {
  const game = gameObject();
  let longest = "";
  for (const side of Object.values(game)) {
    for (const name of Object.keys(side.players)) {
      if (name.length > longest.length) {
        longest = name;
      }
    }
  }
  return longest;
}

function doesLongNameStealATon() {
  const game = gameObject();
  const longName = playerWithLongestName();
  let topSteals = 0;
  let topStealer = "";
  for (const side of Object.values(game)) {
    for (const [name, player] of Object.entries(side.players)) {
      if (player.steals > topSteals) {
        topSteals = player.steals;
        topStealer = name;
      }
    }
  }
  return longName === topStealer;
}

module.exports = {
  gameObject,
  numPointsScored,
  shoeSize,
  teamColors,
  teamNames,
  playerNumbers,
  playerStats,
  bigShoeRebounds,
  mostPointsScored,
  winningTeam,
  playerWithLongestName,
  doesLongNameStealATon,
};
