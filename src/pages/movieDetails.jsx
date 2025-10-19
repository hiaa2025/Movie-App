import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { movieDetails, videoPlay } from "../store/Slices/MovieSlice";
import { CiBookmarkPlus } from "react-icons/ci";
import { FaRegCalendarAlt } from "react-icons/fa";
import { MdAccessTime } from "react-icons/md";
import { AiFillStar } from "react-icons/ai";
import { IoEarth } from "react-icons/io5";
import { BiSolidMoviePlay } from "react-icons/bi";
import Cast from "../components/Cast";
import Loading from "../components/Loading";

function MovieDetails() {
  const dispatch = useDispatch();
  const { movieId } = useParams();
  const moviesList = useSelector((state) => state.movies);
  const movieData = useSelector((state) => state.movies.movieDetails);
  const videoData = useSelector((state) => state.movies.videoPlay);
  console.log(videoData);

  // Extract Genre List
  const genresBox = movieData.genres?.map((genre) => (
    <p
      key={genre.id}
      className="p-2 bg-[var(--bg-secondary-color)] text-white font-semibold rounded-full"
    >
      {genre.name}
    </p>
  ));

  // Get Year
  const year = new Date(movieData.release_date).getFullYear();

  // runtime
  const hours = Math.trunc(movieData.runtime / 60);
  const minutes = movieData.runtime % 60;
  const fullTime = `${hours ? hours : ""} : ${minutes}`;

  useEffect(() => {
    dispatch(movieDetails(movieId));
    dispatch(videoPlay(movieId));
  }, [movieId, dispatch]);
  console.log(moviesList);

  if (moviesList.loading && !movieData.length) {
    return <Loading />;
  }

  return (
    <section className="movie-details container mx-auto mt-5 mb-4">
      <div className="trailer w-full rounded-lg">
        <iframe
          className="h-[350px] w-full rounded-3xl md:h-[750px]"
          src={`https://www.youtube.com/embed/${videoData?.[0]?.key}?autoplay=1&mute=1&loop=1`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>
      <Cast />
      <div className="movieInfo mt-16 flex flex-col lg:flex-row">
        <div className="poster rounded-3xl w-full self-center mb-10 sm:w-[75%] lg:w-[350px]">
          <img
            className="rounded-3xl w-full h-auto"
            src={`https://image.tmdb.org/t/p/w500${movieData?.poster_path}`}
            alt="poster Image"
          />
          <a
            href={movieData.homepage}
            target="_blank"
            className="watch-now w-full px-5 p-3 rounded-3xl bg-[var(--bg-secondary-color)] mt-5 flex justify-center items-center duration-[0.4s] hover:bg-[var(--primary-color)]"
          >
            <BiSolidMoviePlay size={50} />
            <span className="text-2xl ml-3 font-semibold">Watch Now</span>
          </a>
        </div>
        <div className="info flex-1 sm:ml-8">
          <div className="header flex flex-col items-start sm:flex-row sm:justify-between sm:items-center">
            <h1 className="title text-2xl sm:text-3xl font-semibold">
              {movieData?.title}
            </h1>
            <button className="flex w-full mt-5 sm:mt-0 sm:w-fit justify-between items-center px-3 py-2 bg-[var(--primary-color)] text-white rounded-lg duration-[0.4s] hover:opacity-80">
              <CiBookmarkPlus size={30} /> Add to Favourite
            </button>
          </div>
          <div className="overview-container mt-6 mb-10">
            <div className="head relative before:content-[''] before:w-[3px] before:h-full before:bg-[var(--primary-color)] before:absolute before:top-0 before:left-0 mb-5">
              <p className="text-xl font-bold text-[var(--primary-color)] ml-4">
                Overview
              </p>
            </div>
            <p className="overview bg-[var(--bg-secondary-color)] w-fit h-fit px-4 py-3 rounded-3xl">
              {movieData?.overview}
            </p>
          </div>
          <div className="head relative before:content-[''] before:w-[3px] before:h-full before:bg-[var(--primary-color)] before:absolute before:top-0 before:left-0 mb-5 mt-16 ">
            <p className="text-xl font-bold text-[var(--primary-color)] ml-4">
              Details
            </p>
          </div>
          <div className="genrs flex justify-start items-center gap-2 ">
            {genresBox}
          </div>
          <div className="information mt-5 space-y-3">
            <div className="box flex items-center">
              <div className="inner-box bg-gradient-to-r p-2 rounded-full flex from-[var(--bg-secondary-color)] from-50% via-[#171b26] to-[var(--bg-color)]">
                <FaRegCalendarAlt size={20} />
                <span className="ml-2 mr-5">Release year :</span>
              </div>
              <p>{!isNaN(year) ? year : "N / A"}</p>
            </div>
            <div className="box flex items-center">
              <div className="inner-box bg-gradient-to-r p-2 rounded-full flex from-[var(--bg-secondary-color)] from-50% via-[#171b26] to-[var(--bg-color)]">
                <MdAccessTime size={20} />
                <span className="ml-2 mr-5">Run Time :</span>
              </div>
              <p>{fullTime}</p>
            </div>
            <div className="box flex items-center">
              <div className="inner-box bg-gradient-to-r p-2 rounded-full flex from-[var(--bg-secondary-color)] from-50% via-[#171b26] to-[var(--bg-color)]">
                <AiFillStar size={20} />
                <span className="ml-2 mr-5">Rating :</span>
              </div>
              <p>
                {!isNaN(movieData?.vote_average?.toFixed(1))
                  ? movieData?.vote_average?.toFixed(1)
                  : "N / A"}
              </p>
            </div>
            <div className="box flex items-center">
              <div className="inner-box bg-gradient-to-r p-2 rounded-full flex from-[var(--bg-secondary-color)] from-50% via-[#171b26] to-[var(--bg-color)]">
                <IoEarth size={20} />
                <span className="ml-2 mr-5">Country :</span>
              </div>
              <p>{movieData?.production_countries?.[0]?.name}</p>
            </div>
            <div className="box flex items-center">
              <div className="inner-box bg-gradient-to-r p-2 rounded-full flex from-[var(--bg-secondary-color)] from-50% via-[#171b26] to-[var(--bg-color)]">
                <FaRegCalendarAlt size={20} />
                <span className="ml-2 mr-5 ">Date Release :</span>
              </div>
              <p>{movieData?.release_date}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MovieDetails;
