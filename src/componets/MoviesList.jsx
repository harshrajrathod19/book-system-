import Movie from "./Movie.jsx";

import './Movie.css'
function MovieList(){
    return(
        <div className="movieList">
            <Movie />
            <Movie />
            <Movie />
            <Movie />
        </div>
    )
}
export default MovieList;