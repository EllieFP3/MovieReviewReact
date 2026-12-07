import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { Movie } from "../types";

export default function MovieDetails() {

    const id = useParams().id
    const [movie, setMovie] = useState<Movie | null>(null)
    const movieById = `https://localhost:7058/api/Movies/:{${id}}`

    useEffect(() => {
        fetch(movieById)
            .then((response) => response.json())
            .then((data: Movie) => setMovie(data))
    },[])

    if (!movie)
        return <p>Loading...</p>
    else
        return (
            <div>
                <h1 className="text4xl pb-4">Movie Details</h1>
                <p>Movie ID: {movie.id}</p>
                <p>Movie details here...</p>
            </div>
        )
}