import axios from "axios";
import React, { useEffect, useState } from "react";
import requests from "../../request";
import BASE_IMAGE_URL from "../../constatnt";
import { MdInfo, MdPlayArrow } from "react-icons/md";
import { useRecoilState } from "recoil";
import { modalstate, moviestate } from "../../atom/atom";


const Banner = () => {
  const [trending, setTrending] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setshowModal] = useRecoilState(modalstate);
  const [movie, setMovie] = useRecoilState(moviestate);


  useEffect(() => {
    const fetchNetflixOriginals = async () => {
      try {
        console.log("Request URL:", requests.fetchNetflixOriginals);
        const response = await axios.get(requests.fetchTopRated);
        const movies = response?.data?.results || [];
        if (movies.length > 0) {
          setTrending(movies[Math.floor(Math.random() * movies.length)]);
        } else {
          setTrending(null);
        }
      } catch (err) {
        console.error("Error fetching Netflix Originals:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchNetflixOriginals();
  }, []);

  if (loading) {
    return (
      <div className="mt-16 flex items-center justify-center h-64">
        <p>Loading banner...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-16 p-4 text-red-500">
        <p>Error loading banner: {error?.response?.data?.status_message || error.message}</p>
        <p className="text-sm text-gray-400">Check VITE_API_KEY and restart dev server.</p>
      </div>
    );
  }

  if (!trending) {
    return (
      <div className="mt-16 p-4">
        <p>No trending item available.</p>
      </div>
    );
  }

  // safe access
  const title = trending?.name || trending?.title || trending?.original_name || "Untitled";
  const overview = trending?.overview || "";
  const imagePath = trending?.backdrop_path || trending?.poster_path;

  return (
    <div className="flex flex-col space-y-2 py-16 md:space-y-4 lg:h-[65vh] lg:justify-end lg:px-10 lg:pb-12">
      <div className="absolute top-0 left-0 -z-10 h-[95vh] w-screen">
        {imagePath ? (
          <img
            src={`${BASE_IMAGE_URL}${imagePath}`}
            alt={title}
            className="h-screen w-screen object-cover"
          />
        ) : (
          <div className="h-screen w-screen bg-gray-800" />
        )}
      </div>

      <h1 className="text-2xl font-bold md:text-4xl lg:text-7xl">{title}</h1>
      <p className="max-w-xs text-sm md:text-lg lg:max-w-2xl md:max-w-lg lg:text-2xl">{overview}</p>
      
      <div className="flex items-center space-x-2">
				<button
					className="flex items-center rounded bg-white px-5 py-1 text-black transition hover:bg-gray-200 md:px-7 md:py-2 md:text-lg"
          onClick={ ()=> {
            setshowModal(true);
            setMovie(trending);
          }}
					>
					<MdPlayArrow className="mx-2 h-6 w-6 md:h-8 md:w-8" />
					Play
				</button>
				<button
					className="flex items-center rounded bg-[#5a7272] px-5 py-1 hover:bg-[#718a8a] md:px-7 md:py-2 md:text-lg"
					>
					<MdInfo className="mx-2  h-6 w-6 md:h-8 md:w-8" /> More Info
				</button>
			</div>
      
    </div>
  );
};

export default Banner;