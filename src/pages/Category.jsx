import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { nowPlayingMovies } from "../store/Slices/MovieSlice";
import Pagination from "../components/Pagination";
import Loading from "../components/Loading";

function Category() {
  const { category } = useParams();
  const dispatch = useDispatch();
  const { nowPlaying: categoryData, loading } = useSelector(
    (state) => state.movies
  );
  const currentPage = useSelector((state) => state.pagination.currentPage);
  console.log(currentPage);

  useEffect(() => {
    dispatch(nowPlayingMovies(currentPage));
  }, [category, currentPage]);

  if (loading && !categoryData.length) {
    return <Loading />;
  }

  return (
    <>
      <section className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5 px-4 mt-10 mb-10">
        {categoryData &&
          categoryData.map((movie) => {
            return (
              <div
                key={movie.id}
                className="relative duration-[0.4s] overflow-hidden group"
              >
                <div className="rating absolute top-4 left-4 z-10 w-11 h-11 rounded-full bg-black/50 border-2 border-[var(--primary-color)] flex justify-center items-center movies-center pointer-events-none">
                  {movie.vote_average.toFixed(1)}
                </div>
                <p className="overview-slider text-[12px] absolute -bottom-full duration-[0.3s] left-2 z-10 pointer-events-none group-hover:bottom-[20%]">
                  {movie.overview}
                </p>
                <Link
                  to={`/movies/${movie.id}`}
                  className=" main relative block duration-[0.4s] before:content-[''] before:absolute before:left-0 before:bottom-0  before:w-full before:h-0 hover:before:bg-black/50 hover:before:h-full rounded-3xl overflow-hidden"
                >
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="rounded-lg w-full  h-auto  object-cover object-center"
                  />
                  <div className="absolute bottom-4 left-2 px-2 rounded">
                    <p className="text-l font-bold text-white">
                      {movie.title ? movie.title : movie.name}
                    </p>
                  </div>
                </Link>
              </div>
            );
          })}
      </section>
      <Pagination />
    </>
  );
}

export default Category;
