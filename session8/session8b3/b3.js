const players = [
    "Messi - Forward",
    "Ronaldo - Forward",
    "Neymar - Forward",
    "De Bruyne - Midfielder",
    "Kante - Midfielder",
    "Van Dijk - Defender",
    "Alisson - Goalkeeper"
];
const position = (players,position)=>{
    return players.filter((element) => {
        const parts = element.split(" - ");
        return parts[1] === position;
    });)
}