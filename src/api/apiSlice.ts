import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface MovieDetails {
    id: number;
    title: string;
    overview: string;
    poster_path: string;
    backdrop_path: string;
    release_date: string;
    vote_average: number;
    genres: { id: number; name: string }[];
}

export interface Video {
    id: string;
    key: string;
    name: string;
    type: string;
    site: string;
}

interface MoviesResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}
export interface MovieSummary {
    id: number;
    title: string;
    poster_path: string;
    vote_average: number;
    release_date: string;
  }
  

interface Movie {
    id: number;
    title: string;
    poster_path: string;
    vote_average: number;
    release_date: string;
}


export const apiSlice = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_BASE_URL }),
    endpoints: (builder) => ({
        getMovies: builder.query<MoviesResponse, number>({
            query: (page = 1) =>
                `/discover/movie?page=${page}&language=ru&api_key=${import.meta.env.VITE_TMDB_TOKEN2}`,
        }),
        getMovie: builder.query<MovieDetails, number>({
            query: (id) => `/movie/${id}?language=ru&api_key=${import.meta.env.VITE_TMDB_TOKEN2}`,
        }),
        getSimilarMovies: builder.query<{ results: MovieDetails[] }, number>({
            query: (id) => `/movie/${id}/similar?language=ru&api_key=${import.meta.env.VITE_TMDB_TOKEN2}`,
        }),
        getMovieImages: builder.query<{ posters: any[] }, number>({
            query: (id) => `/movie/${id}/images?language=ru&api_key=${import.meta.env.VITE_TMDB_TOKEN2}`,
        }),
        getMovieVideos: builder.query<{ results: Video[] }, number>({
            query: (id) => `/movie/${id}/videos?language=ru&api_key=${import.meta.env.VITE_TMDB_TOKEN2}`,
        }),
    }),
});

export const {
    useGetMoviesQuery,
    useGetMovieQuery,
    useGetSimilarMoviesQuery,
    useGetMovieImagesQuery,
    useGetMovieVideosQuery,
} = apiSlice;
