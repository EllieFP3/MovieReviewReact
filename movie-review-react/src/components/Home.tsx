import { useEffect, useState } from "react";
import type { Movie } from "../types"
import { Link } from "react-router";

export default function Home() {
    const [movies, setMovies] = useState<Movie[] | null>(null)
    const allMovies = "https://localhost:7058/api/Movies"

    useEffect(() => {
        fetch(allMovies)
            .then((response) => response.json())
            .then((data: Movie[]) => setMovies(data))
    },[])

    if (!movies)
        return <p>Loading...</p>
    else
        return (
            <>
                <h1 className="text-4xl pb-4">Movies</h1>
                {movies?.map((movie) => (
                    <div key={movie.id} className="mb-4">
                        <h2 className="text-2xl pb-2">{movie.title}</h2>
                        <p>{movie.synopsys}</p>
                        <p>Genre: {movie.genre.title}</p>
                        <p>Audience Rating: {movie.audiencerating.title}</p>
                        <p><Link to={'/movies/${movie.id}'} classname="text-blue-500">View</Link></p>
                    </div>
                ))}
            </>
        )
}