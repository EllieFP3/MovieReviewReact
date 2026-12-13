import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { Movie } from "../types";
import logo from "../assets/logo.png"
import { Link } from "react-router";

export default function MovieDetails() {

    const id = useParams().id
    const [movie, setMovie] = useState<Movie | null>(null)
    const movieById = `https://localhost:7058/api/Movies/${id}`

    useEffect(() => {
        fetch(movieById)
            .then((response) => response.json())
            .then((data: Movie) => setMovie(data))
    },[])

    if (!movie)
        return <p>Loading...</p>
    else
        return (
            <>
                <header className="bg-linear-to-br from-sky-500 to-orange-500 h-24">
                    <Link to="/">
                    <img src={logo} alt="Logo" className="h-full w-auto" style={{mixBlendMode: 'multiply'}}></img>
                    </Link>
                </header>
                <main>
                    <div className="max-w-7xl mx-auto p-6">
                        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 gap-6 justify-items-center">
                            <div className="w-full max-w-sm">
                                <img className="w-full aspect-2/3 object-cover rounded-4xl border-4 border-sky-500" src={movie.imageUrl} alt="Movie Poster"/>
                            </div>
                            <div className="flex flex-col gap-4">
                                <div className="rounded-4xl border-4 border-sky-500 bg-orange-500 text-slate-100 font-mono p-4">
                                    <p className="p-4 border-b-2 border-sky-500">Synopsys: {movie.synopsys}</p>
                                {/* </div> */}
                                {/* <div className="rounded-4xl border-4 border-sky-500 bg-orange-500 text-slate-100 font-mono p-4"> */}
                                    <p className="p-4 border-b-2 border-sky-500">Genre: {movie.genre.title}</p>
                                {/* </div> */}
                                {/* <div className="rounded-4xl border-4 border-sky-500 bg-orange-500 text-slate-100 font-mono p-4"> */}
                                    <p className="p-4 border-b-2 border-sky-500">Audience Rating : {movie.audienceRating.title}</p>
                                {/* </div> */}
                                {/* <div className="rounded-4xl border-4 border-sky-500 bg-orange-500 text-slate-100 font-mono p-4"> */}
                                    <p className="p-4 border-b-2 border-sky-500">Runtime: {Math.floor(movie.runtimeInMinutes / 60)}h {(movie.runtimeInMinutes)%60}m </p>
                                {/* </div> */}
                                {/* <div className="rounded-4xl border-4 border-sky-500 bg-orange-500 text-slate-100 font-mono p-4"> */}
                                    <p className="p-4">Release Date: {new Date(movie.releaseDate).toLocaleDateString("en-US", {month: "long", day: "numeric", year: "numeric",})}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <h1 className="text-4xl font-bold text-orange-500 font-mono h-24 flex items-center pl-16">Critic Reviews</h1>
                    {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 items-stretch h-48"> */}
                    <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory ">
                        {movie.criticReviews?.filter((review) => review.isPublished == true)
                            .map((review) => ( 
                            // <div key={review.id} className="mb-4 h-full p-4">
                            <div key={review.id} className="mb-4 h-full p-4 shrink-0 snap-start line-clamp-2 w-1/3">
                                <div className="bg-orange-500 rounded-4xl border-4 border-sky-500 flex flex-col flex-grow font-mono text-slate-100 p-5 h-48">
                                    <p className="font-bold">{review.user.name} - ★{review.rating}/5</p>
                                    {/* <div className="flex justify-between">
                                        <span className="font-bold">{review.user.name}</span>
                                        <span className="pr-10">★{review.rating}/5</span>
                                    </div> */}
                                    <p className="pt-4">{review.description}</p>
                                    <p className="mt-auto flex justify-center p-1">{new Date(review.createdDate).toLocaleDateString("en-US", {month: "long", day: "numeric", year: "numeric",})}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </main>
            </>
        )
}