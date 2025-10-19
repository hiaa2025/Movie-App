import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";
import Loading from "./Loading";

function Slider({ data }) {
  return (
    <>
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={20}
        slidesPerView={5}
        navigation
        autoplay={{ delay: 3000 }}
        loop={true}
        breakpoints={{
          200: { slidesPerView: 2 },
          // 540: { slidesPerView: 3 },
          780: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1500: { slidesPerView: 5 },
          2000: { slidesPerView: 6 },
        }}
      >
        {data.map((item) => (
          <SwiperSlide
            key={item.id}
            className="relative duration-[0.4s] overflow-hidden group"
          >
            <div className="rating absolute top-4 left-4 z-10 w-11 h-11 rounded-full bg-black/50 border-2 border-[var(--primary-color)] flex justify-center items-center pointer-events-none">
              {item.vote_average.toFixed(1)}
            </div>
            <p className="overview-slider text-[12px] absolute -bottom-full duration-[0.3s] left-2 z-10 pointer-events-none group-hover:bottom-[20%]">
              {item.overview}
            </p>
            <Link
              to={`/movies/${item.id}`}
              className=" main relative block duration-[0.4s] before:content-[''] before:absolute before:left-0 before:bottom-0  before:w-full before:h-0 hover:before:bg-black/50 hover:before:h-full rounded-3xl overflow-hidden"
            >
              <img
                src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                alt={item.title}
                className="rounded-lg w-full  h-auto  object-cover object-center"
              />
              <div className="absolute bottom-4 left-2 px-2 rounded">
                <p className="text-l font-bold text-white">
                  {item.title ? item.title : item.name}
                </p>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
}

export default Slider;
