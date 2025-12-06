export default function GameCard({ game }) {
    return (
        <>
            <div className="h-[200px] relative rounded-lg overflow-hidden shadow-md">
                <img src={game.background_image} alt={game.name} className="w-full h-full object-cover brightness-50" />
                <p className="absolute bottom-2 w-full text-center text-white font-semibold text-sm px-2" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
                    {game.name}
                </p>
            </div>
        </>
    );
}
