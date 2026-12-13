import { useEffect, useState } from "react";
import type { Movie } from "../types"
import logo from "../assets/logo.png"
import { Link } from "react-router";

export default function Home() {
    const [movies, setMovies] = useState<Movie[] | null>(null)
    const [search, setSearch] = useState("")
    const allMovies = "https://localhost:7058/api/Movies"

    useEffect(() => {
        fetch(allMovies)
            .then((response) => response.json())
            .then((data: Movie[]) => setMovies(data))
    },[])

    const filteredMovies = movies?.filter((movie) => movie.title.toLowerCase().includes(search.toLowerCase()))

    if (!movies)
        return <p>Loading...</p>
    else
        return (
            <>
                <header className="bg-linear-to-br from-sky-500 to-orange-500 h-24 flex justify-between font-mono">
                    <span className="pr-10">
                        <Link to="/">
                            <img src={logo} alt="Logo" className="h-full w-auto" style={{mixBlendMode: 'multiply'}}></img>
                        </Link>
                    </span>
                   <span className="flex items-center pr-10">
                        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search movie entries" 
                        className="rounded-md border-2 border-slate-900 bg-slate-100 disabled:text-slate-900 focus:text-orange-500 focus:placeholder-slate-100"></input>
                   </span>
                </header>
                <main className="bg-slate-100">
                    <div>
                        <h1 className="text-4xl font-bold text-orange-500 font-mono h-24 flex items-center justify-center">All Movies</h1>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 m-4 items-stretch">
                        {filteredMovies?.map((movie) => (
                            <div key={movie.id} className="mb-4 h-full">
                                <div className="w-full rounded overflow-hidden shadow-lg rounded-4xl h-full flex flex-col">
                                <img className="w-full aspect-2/3 object-cover rounded-t-4xl border-l-4 border-r-4 border-t-4 border-sky-500" src={movie.imageUrl} alt="Movie Poster"/>
                                <div className="px-6 py-4 bg-orange-500 rounded-b-4xl border-l-4 border-r-4 border-b-4 border-t-2 border-sky-500 text-center flex flex-col flex-grow">
                                    <div className="h-16 flex items-center justify-center">
                                        <div className="font-bold text-m mb-2 text-slate-100 font-mono min-h-55 flex items-center justify-center line-clamp-2">{movie.title}</div>
                                    </div>
                                    <div>
                                        <p></p>
                                    </div>
                                    <div className="mt-auto flex justify-center p-1">
                                        <p><Link to={`/Movies/${movie.id}`} className="rounded-full px-4 py-1 bg-slate-100 text-orange-500 hover:text-sky-500 font-mono">View More</Link></p>
                                    </div>
                                </div>
                                </div>
                            </div> 
                        ))}
                        </div>
                    </div>
                </main>
            </>
        )
}