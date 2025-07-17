import React from 'react'
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import api from '../../Axios/api'; // your configured Axios instance

export default function Info() {


 const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    api.get(`/movie/${id}`).then((res) => setMovie(res.data));
  }, [id]);

  if (!movie) return <div>Loading...</div>;


  return (
    <div className='h-screen w-full flex justify-center bg-gray-100 pt-20'>
      <div className='h-auto w-[90%] bg-white shadow-lg flex flex-col items-center sm:items-start space-y-8 py-8 sm:pl-20'>
        <div className='flex space-x-6'>
          <img 
      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
      alt={movie.title}
      className='h-[200px] w-[120px] sm:h-[300px] sm:w-[50%] rounded-md'
       />
       <div className='flex flex-col justify-center space-y-4'>
        <div className='flex space-x-2'>
          <img src="/assets/IMDB_Logo_2016.png" alt='imdb' className='h-6'></img>
          <p className=''>:</p>
          <p>{movie.vote_average}/10</p>
          </div>
          <a 
          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(movie.title + " trailer")}`}
           target="_blank" rel="noopener noreferrer"
          className='h-10 w-32 bg-blue-500 rounded-md flex justify-center items-center'>
            <p className='text-white text-lg'>Watch trailer</p>
          </a>
       </div>
        </div>
       <h1 className="text-2xl font-bold">{movie.title}</h1>
      <p className='m-10 sm:m-0'>{movie.overview}</p>
      </div>
    </div>
  )
}
