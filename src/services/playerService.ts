
export interface Player {
    id: number;
    name: string;
    wins: number;
    losses: number;
    totalScore: number;
}

export interface RatingResponse {
    id: number;
    name: string;
    rating: number;
    totalGames: number;
}

export interface PlayersResponse {
    count: number;
    players: Player[];
}

export interface HealthResponse {
    status: string;
    uptime: number;
    timestamp: string;
    version: string;
}


const players: Player[] = [
    {id: 1, name: 'ShadowStrike', wins: 15, losses: 5, totalScore: 2850},
    {id: 2, name: 'NoobMaster', wins: 3, losses: 12, totalScore: 4200},
    {id: 3, name: 'ProGamer99', wins: 0, losses: 0, totalScore: 0}
];


export function calculateRating(player: Player): number {
    const totalGames = player.wins + player.losses;

    if (totalGames === 0){
        return 0;
    }
    
    const winRate = (player.wins / totalGames) * 100;
    const averageScore = player.totalScore / totalGames;
    const rating = winRate + averageScore;

    return Math.round(rating * 100) /100;
}

export function getPlayerById(id: number): Player | undefined {
    return players.find(player => player.id === id);
}
