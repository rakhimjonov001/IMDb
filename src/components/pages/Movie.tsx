import React, { useMemo } from "react";
import { useParams } from "react-router";
import MovieCard from "../custom/MovieCard";
import { Badge } from "@/components/ui/badge";
import {
  useGetMovieQuery,
  useGetSimilarMoviesQuery,
  useGetMovieImagesQuery,
  useGetMovieVideosQuery,
} from "@/api/apiSlice";

const Movie: React.FC = () => {
  const { id } = useParams();
  const movieId = Number(id);

  const { data: movie, isLoading: loadingMovie, isError: errorMovie } = useGetMovieQuery(movieId);
  const { data: related } = useGetSimilarMoviesQuery(movieId);
  const { data: posters } = useGetMovieImagesQuery(movieId);
  const { data: videos } = useGetMovieVideosQuery(movieId);

  const trailer = useMemo(() => videos?.results.find((v) => v.type === "Trailer"), [videos]);

  if (loadingMovie) return <div className="text-center py-10 text-neutral-400">Загрузка...</div>;
  if (errorMovie || !movie) return <div className="text-center py-10 text-red-500">Ошибка загрузки фильма</div>;

  return (
    <div className="px-4 md:px-8 py-6">
      <div className="flex flex-col md:flex-row gap-6 mb-10">
        <img
          src={`${import.meta.env.VITE_TMDB_IMAGES}${movie.poster_path}`}
          alt={movie.title}
          className="rounded-md w-full md:w-64"
        />
        <div>
          <h1 className="text-3xl font-semibold mb-2">{movie.title}</h1>
          <div className="flex items-center gap-3 mb-4 text-sm text-neutral-400">
            <span>{movie.release_date}</span>
            <span>•</span>
            <span>★ {movie.vote_average.toFixed(1)}</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {movie.genres.map((genre) => (
              <Badge key={genre.id} variant="secondary" className="bg-yellow-400/20 text-yellow-400 text-xs">
                {genre.name}
              </Badge>
            ))}
          </div>
          <p className="text-neutral-300 max-w-2xl leading-relaxed">{movie.overview}</p>

          <div className="flex items-center justify-start gap-4 w-full overflow-x-scroll mt-4">
            {posters?.posters.map((poster: any) => (
              <img
                key={poster.file_path}
                src={`${import.meta.env.VITE_TMDB_IMAGES}${poster.file_path}`}
                alt="tmdb"
                className="w-[200px] h-[200px] object-cover"
              />
            ))}
          </div>
        </div>
      </div>

      {trailer && (
        <div className="mb-8">
          <h1 className="text-3xl mb-4">Главный трейлер</h1>
          <iframe
            className="w-full h-[400px]"
            src={`https://www.youtube.com/embed/${trailer.key}`}
            referrerPolicy="strict-origin-when-cross-origin"
            title={`Трейлер: ${movie.title}`}
          />
        </div>
      )}

      <h2 className="text-xl font-semibold mb-4">Похожие фильмы</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {related?.results.map((rel) => (
          <MovieCard key={rel.id} movie={rel} />
        ))}
      </div>
    </div>
  );
};

export default Movie;
