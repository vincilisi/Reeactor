import { useLoaderData, useParams } from "react-router-dom";
import GameList from "../Components/HomeComponents/Gamelist";
import GameCard from "../Components/HomeComponents/GameCard";

export default function GenrePage() {
    const games = useLoaderData();
    const { slug } = useParams();

    return (
        <div className="w-full">
            <h1 className="font-electro text-3xl text-center font-bold py-6 w-full neon-white">
                Filtered by genre: {slug}
            </h1>
            <GameList>
                {games.map((game) => (
                    <GameCard key={game.id} game={game} />
                ))}
            </GameList>
        </div>
    );
}