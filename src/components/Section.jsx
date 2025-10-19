import { BiCameraMovie } from "react-icons/bi";
import { BiSolidMoviePlay } from "react-icons/bi";
import Slider from "./Slider";
import { Clapperboard, Video } from "lucide-react";
import { Link } from "react-router-dom";

function Section(props) {
  const getCategory = (category) => {
    const text = category.toLowerCase();
    return text.replace(" ", "-");
  };

  return (
    <section className={`${props.headText}-section mt-10`}>
      <div className="container flex justify-between items-center mb-5">
        <Link
          to={`/category/${getCategory(props.category)}`}
          className="text-xl extraSm:text-lg font-bold text-[var(--primary-color)] border border-[var(--border-color)] px-4 py-2 rounded-lg duration-[0.4s] hover:opacity-70"
        >
          {props.category}
        </Link>
        <div className="box flex justify-center items-center">
          <h2 className="text-2xl extraSm:xl font-bold text-[var(--primary-color)] mr-2">
            {props.headText}
          </h2>
          {props.headText === "Movies" ? (
            <Video color="var(--primary-color)" size={30} />
          ) : (
            <Clapperboard color="var(--primary-color)" size={30} />
          )}
        </div>
      </div>
      <Slider data={props.data} />
    </section>
  );
}

export default Section;
