import Modal from "@mui/material/Modal";
import { XIcon } from "@heroicons/react/solid";
import { useRecoilState } from "recoil";
import { modalstate, moviestate } from "../atom/atom.js";
import { useEffect, useState, useRef } from "react";
import axios from "axios";
import ReactPlayer from "react-player";
import { FaPause, FaPlay, FaVolumeMute, FaVolumeUp } from "react-icons/fa";
import { toast } from "react-toastify";

const MovieModal = () => {
  const [showModal, setShowModal] = useRecoilState(modalstate);
  const [movie] = useRecoilState(moviestate);
  const [key, setKey] = useState(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false); // Start with false
  const [genres, setGenres] = useState([]);
  const playerRef = useRef(null);

  const handleClose = () => {
    // Pause video before closing
    setPlaying(false);
    setTimeout(() => {
      setShowModal(false);
    }, 100); // Small delay to ensure video is paused
  };

  useEffect(() => {
    if (!movie) return;

    const fetchTrailers = async () => {
      try {
        const { data } = await axios.get(
          `https://api.themoviedb.org/3/${
            movie?.media_type === "tv" ? "tv" : "movie"
          }/${movie?.id}?api_key=${
            import.meta.env.VITE_API_KEY
          }&language=en-US&append_to_response=videos`
        );
        
        setGenres(data?.genres || []);

        if (data?.videos?.results?.length > 0) {
          const trailer = data.videos.results.find(
            (video) => video.type === "Trailer"
          );
          setKey(trailer ? trailer.key : data.videos.results[0].key);
        } else {
          setKey(null);
          toast.error("No trailer available for this content");
        }
      } catch (error) {
        console.error("Error fetching trailer:", error);
        setKey(null);
        toast.error("Failed to load trailer");
      }
    };

    fetchTrailers();
  }, [movie]);

  // Reset player state when modal closes
  useEffect(() => {
    if (!showModal) {
      setPlaying(false);
      setKey(null);
    }
  }, [showModal]);

  return (
    <Modal
      className="fixed !top-7 left-0 right-0 z-50 mx-auto w-full max-w-5xl overflow-y-scroll rounded-md scrollbar-hide"
      open={showModal}
      onClose={handleClose}
    >
      <div className="relative bg-[#181818] rounded-md overflow-hidden">
        <button
          className="absolute right-5 top-5 z-40 h-9 w-9 border-none bg-[#181818] hover:bg-[#181818] rounded-full flex items-center justify-center"
          onClick={handleClose}
        >
          <XIcon className="h-6 w-6" />
        </button>

        <div className="relative pt-[56.25%] bg-black">
          {key ? (
            <ReactPlayer
              ref={playerRef}
              url={`https://www.youtube.com/watch?v=${key}`}
              width="100%"
              height="100%"
              style={{ position: "absolute", top: 0, left: 0 }}
              playing={playing}
              muted={muted}
              controls={false}
              onReady={() => setPlaying(true)} // Start playing when ready
              onError={() => {
                toast.error("Failed to load video");
                setKey(null);
              }}
              config={{
                youtube: {
                  playerVars: {
                    modestbranding: 1,
                    rel: 0,
                  },
                },
              }}
            />
          ) : (
            <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-gray-900 text-white">
              Trailer not available
            </div>
          )}

          {key && (
            <div className="absolute bottom-10 flex w-full items-center justify-between px-10">
              <button
                className="flex items-center gap-x-2 rounded bg-white px-8 py-2 text-xl font-bold text-black transition hover:bg-gray-200"
                onClick={() => setPlaying(!playing)}
              >
                {playing ? (
                  <>
                    <FaPause className="h-5 w-5" /> Pause
                  </>
                ) : (
                  <>
                    <FaPlay className="h-5 w-5" /> Play
                  </>
                )}
              </button>

              <button
                className="flex items-center gap-x-2 rounded bg-[rgba(255,255,255,0.25)] px-4 py-2 text-white transition hover:bg-[rgba(255,255,255,0.35)]"
                onClick={() => setMuted(!muted)}
              >
                {muted ? (
                  <FaVolumeMute className="h-5 w-5" />
                ) : (
                  <FaVolumeUp className="h-5 w-5" />
                )}
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-col space-y-4 px-10 py-8 text-white">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-green-500">
              {movie?.vote_average * 10}% Match
            </span>
            <span>{movie?.release_date || movie?.first_air_date}</span>
          </div>
          
          <p className="text-lg">{movie?.overview}</p>
          
          {genres.length > 0 && (
            <p>
              <span className="text-gray-400">Genres: </span>
              {genres.map((g) => g.name).join(", ")}
            </p>
          )}
          
          <p>
            <span className="text-gray-400">Original Language: </span>
            {movie?.original_language?.toUpperCase()}
          </p>
          
          <p>
            <span className="text-gray-400">Total votes: </span>
            {movie?.vote_count?.toLocaleString()}
          </p>
        </div>
      </div>
    </Modal>
  );
};

export default MovieModal;