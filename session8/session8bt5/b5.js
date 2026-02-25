const players = [
    "Messi - Forward - 25 - 15",
    "Ronaldo - Forward - 30 - 10",
    "Neymar - Forward - 18 - 20",
    "De Bruyne - Midfielder - 8 - 25",
    "Kante - Midfielder - 2 - 5",
    "Van Dijk - Defender - 5 - 3",
    "Alisson - Goalkeeper - 0 - 1"
];

const reportTopPerformers = (minPerformance, players) => {
    const playersPerformance = players.map((player) => {
        const parts = player.split(" - ");

        const name = parts[0];
        const goals = Number(parts[2]);
        const assists = Number(parts[3]);

        const performance = goals + assists;

        return {
            name: name,
            performance: performance
        };
    });
    const topPlayers = playersPerformance.filter((player) => {
        return player.performance >= minPerformance;
    });
    let total = 0;
    topPlayers.forEach((player) => {
        console.log(`${player.name}: ${player.performance}`);
        total += player.performance;
    });
    console.log(`Tổng hiệu suất: ${total}`);
    return total;
};