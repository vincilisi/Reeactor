import { useLoaderData } from "react-router-dom";
import GameList from "../Components/HomeComponents/Gamelist";
import GameCard from "../Components/HomeComponents/GameCard";

export default function Homepage() {
    const games = useLoaderData();

    return (
        <div className="w-full background-black">
            <h1 className="font-electro text-8xl text-center font-bold py-6 w-full neon-white">Reactor</h1>
            <GameList>
                {games.map((game) => (
                    <GameList.Card key={game.id} game={game} />
                ))}
            </GameList>
        </div>
    );
}
