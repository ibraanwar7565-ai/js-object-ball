const {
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
} = require("./index");

describe("gameObject", () => {
  test("returns an object with home and away keys", () => {
    const game = gameObject();
    expect(game).toHaveProperty("home");
    expect(game).toHaveProperty("away");
  });
});

describe("numPointsScored", () => {
  test("returns points for Alan Anderson", () => {
    expect(numPointsScored("Alan Anderson")).toBe(22);
  });
  test("returns points for Ben Gordon", () => {
    expect(numPointsScored("Ben Gordon")).toBe(33);
  });
});

describe("shoeSize", () => {
  test("returns shoe size for Alan Anderson", () => {
    expect(shoeSize("Alan Anderson")).toBe(16);
  });
  test("returns shoe size for Mason Plumlee", () => {
    expect(shoeSize("Mason Plumlee")).toBe(19);
  });
});

describe("teamColors", () => {
  test("returns colors for Brooklyn Nets", () => {
    expect(teamColors("Brooklyn Nets")).toEqual(["Black", "White"]);
  });
  test("returns colors for Charlotte Hornets", () => {
    expect(teamColors("Charlotte Hornets")).toEqual(["Turquoise", "Purple"]);
  });
});

describe("teamNames", () => {
  test("returns both team names", () => {
    expect(teamNames()).toContain("Brooklyn Nets");
    expect(teamNames()).toContain("Charlotte Hornets");
  });
});

describe("playerNumbers", () => {
  test("returns all jersey numbers for Brooklyn Nets", () => {
    expect(playerNumbers("Brooklyn Nets")).toEqual(
      expect.arrayContaining([0, 30, 11, 1, 31])
    );
  });
  test("returns all jersey numbers for Charlotte Hornets", () => {
    expect(playerNumbers("Charlotte Hornets")).toEqual(
      expect.arrayContaining([4, 0, 2, 8, 33])
    );
  });
});

describe("playerStats", () => {
  test("returns stats object for Alan Anderson", () => {
    const stats = playerStats("Alan Anderson");
    expect(stats.points).toBe(22);
    expect(stats.rebounds).toBe(12);
    expect(stats.assists).toBe(12);
    expect(stats.steals).toBe(3);
  });
  test("returns stats object for Ben Gordon", () => {
    const stats = playerStats("Ben Gordon");
    expect(stats.points).toBe(33);
    expect(stats.shoe).toBe(15);
  });
});

describe("bigShoeRebounds", () => {
  test("returns rebounds for the player with the biggest shoe size", () => {
    // Mason Plumlee has shoe 19 (largest) and 11 rebounds
    expect(bigShoeRebounds()).toBe(11);
  });
});

describe("mostPointsScored", () => {
  test("returns the player name with the most points", () => {
    // Ben Gordon has 33 points (highest)
    expect(mostPointsScored()).toBe("Ben Gordon");
  });
});

describe("winningTeam", () => {
  test("returns the team name with the most total points", () => {
    // Charlotte Hornets: 10+12+24+33+6 = 85
    // Brooklyn Nets: 22+12+17+26+19 = 96
    expect(winningTeam()).toBe("Brooklyn Nets");
  });
});

describe("playerWithLongestName", () => {
  test("returns the player with the longest name (15 chars)", () => {
    // Both "Bismack Biyombo" and "Brendan Haywood" are 15 chars; first found wins
    expect(playerWithLongestName()).toBe("Bismack Biyombo");
  });
});

describe("doesLongNameStealATon", () => {
  test("returns true if the longest-named player has the most steals", () => {
    // Bismack Biyombo (longest name) has 7 steals; Brendan Haywood leads with 22
    expect(doesLongNameStealATon()).toBe(false);
  });
});
