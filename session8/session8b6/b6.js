const players = [
    "Messi - Forward - 25 - 15 - 34",
    "Ronaldo - Forward - 30 - 10 - 38",
    "Neymar - Forward - 18 - 20 - 32",
    "De Bruyne - Midfielder - 8 - 25 - 35",
    "Kante - Midfielder - 2 - 5 - 36",
    "Van Dijk - Defender - 5 - 3 - 33",
    "Alisson - Goalkeeper - 0 - 1 - 37"
];

const reportByPosition = (players, minGoals) => {

  const parsed = players.map(p => {
    const [name, position, goals, assists, matches] = p.split(" - ");
    return {
      name,
      position,
      goals: Number(goals),
      assists: Number(assists),
      matches: Number(matches)
    };
  });

  const filtered = parsed.filter(p => p.goals >= minGoals);

  const totalTeamGoals = filtered.reduce((sum, p) => sum + p.goals, 0);

  const grouped = filtered.reduce((acc, p) => {
    if (!acc[p.position]) acc[p.position] = [];
    acc[p.position].push(p);
    return acc;
  }, {});

  Object.entries(grouped).forEach(([position, group]) => {
    const totalPlayers = group.length;
    const totalGoals = group.reduce((sum, p) => sum + p.goals, 0);
    const totalAssists = group.reduce((sum, p) => sum + p.assists, 0);
    const totalMatches = group.reduce((sum, p) => sum + p.matches, 0);
    const avgEfficiency = ((totalGoals + totalAssists) / totalMatches).toFixed(2);

    console.log(`=== ${position} ===`);
    console.log(`Số lượng cầu thủ: ${totalPlayers}`);
    console.log(`Tổng bàn thắng: ${totalGoals}`);
    console.log(`Tổng kiến tạo: ${totalAssists}`);
    console.log(`Tổng số trận: ${totalMatches}`);
    console.log(`Trung bình hiệu suất/trận: ${avgEfficiency}`);
  });
   console.log("----------------------------------");
   console.log(`Tổng bàn thắng toàn đội: ${totalTeamGoals}`);
};

reportByPosition(players, 5)