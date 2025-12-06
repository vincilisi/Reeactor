import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Sidebar() {
    const [genres, setGenres] = useState([]);

    useEffect(() => {
        fetch(`https://api.rawg.io/api/genres?key=${import.meta.env.VITE_API_KEY}`)
            .then(response => response.json())
            .then(data => setGenres(data.results))
            .catch(error => console.error("Error loading genres:", error));
    }, []);

    return (
        <>
            <nav className="h-screen bg-nav neon-white-soft flex items-center justify-center">
                <ul className="text-center">
                    {genres.map((genre) => {
                        return (
                            <li className="mb-2" key={genre.id}>
                                <Link to={`/genre/${genre.slug}`}>{genre.name}</Link>
                            </li>
                        );
                    })
                    }
                </ul>
            </nav>
        </>
    );
}
