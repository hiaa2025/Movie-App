import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { popularMovies } from "../store/Slices/MovieSlice";
import { BiCameraMovie, BiSolidMoviePlay } from "react-icons/bi";

function SectionFixed(props) {
    const dispatch = useDispatch()
    // const moviesList = useSelector((state) => state.movies);
    

    useEffect(()=>{
        dispatch(popularMovies)
    })
    
    
    return (  
        <section className={`${props.headText}-section mt-10`}>
            <div className="container flex justify-between items-center mb-5">
            <a
                href="#"
                className="text-xl extraSm:text-lg font-bold text-[var(--primary-color)] border border-[var(--border-color)] px-4 py-2 rounded-lg duration-[0.4s] hover:opacity-70"
            >
                {props.filter}
            </a>
            <div className="box flex justify-center items-center">
                <h2 className="text-2xl extraSm:xl font-bold text-[var(--primary-color)] mr-2">
                {props.headText}
                </h2>
                {props.headText === "Movies" ? (
                <BiCameraMovie color="var(--primary-color)" size={30} />
                ) : (
                <BiSolidMoviePlay color="var(--primary-color)" size={30} />
                )}
            </div>
            </div>
            <div className="moviesContainer">
                <div className="boxes grid grid-cols-5">
                    <div className="box w-full h-full bg-blue-600"></div>
                    <div className="box w-full h-full bg-blue-600"></div>
                    <div className="box w-full h-full bg-blue-600"></div>
                    <div className="box w-full h-full bg-blue-600"></div>
                    <div className="box w-full h-full bg-blue-600"></div>
                    <div className="box w-full h-full bg-blue-600"></div>
                    <div className="box w-full h-full bg-blue-600"></div>
                    <div className="box w-full h-full bg-blue-600"></div>
                    <div className="box w-full h-full bg-blue-600"></div>
                    <div className="box w-full h-full bg-blue-600"></div>
                    <div className="box w-full h-full bg-blue-600"></div>
                    <div className="box w-full h-full bg-blue-600"></div>
                    <div className="box w-full h-full bg-blue-600"></div>
                    <div className="box w-full h-full bg-blue-600"></div>
                    <div className="box w-full h-full bg-blue-600"></div>
                </div>
            </div>
        </section>
    );
}

export default SectionFixed;