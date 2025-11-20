import React from "react";
import { useSaved } from "@/providers/SavedProvider";
import MovieCard from "../custom/MovieCard";
import { useGetMovieQuery } from "@/api/apiSlice";

const Saved: React.FC = () => {
  const { saved } = useSaved();

  if (saved.length === 0) {
    return (
      <div className="px-4 md:px-8 py-6">
        <h1 className="text-2xl font-semibold mb-6">Сохранённые фильмы 🎬</h1>
        <p className="text-lg text-gray-400 text-center mt-10">
          Нет сохранённых фильмов 😢
        </p>
      </div>
    );
  }

  return (
    <div className="px-4 md:px-8 py-6">
      <h1 className="text-2xl font-semibold mb-6">Сохранённые фильмы 🎬</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {saved.map((id: number) => {
          const { data: movie, isLoading, isError } = useGetMovieQuery(id);

          if (isLoading) return <p key={id}>Загрузка...</p>;
          if (isError || !movie) return <p key={id}>Ошибка</p>;

          return <MovieCard key={movie.id} movie={movie} />;
        })}
      </div>
    </div>
  );
};

export default Saved;
