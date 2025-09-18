import React from 'react'
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchBollywood } from '../../features/bollywoodslice';

export default function Bollywood() {
  const { items, loading, error } = useSelector((state) => state.bollywood);

  const dispatch = useDispatch();

    useEffect(() => {
      dispatch(fetchBollywood());
    }, [dispatch]);

        if (loading) return <p>Loading movies...</p>;
  if (error) return <p style={{color: "red"}}>Error: {error}</p>;


  return (
    <div className="min-h-screen w-full flex justify-center bg-gray-100 pt-20">
              <div className="w-[90%] bg-white shadow-lg p-6">
                <h1 className="text-2xl font-semibold mb-6">Bollywood</h1>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                  {items.map((movie) => (
                    <Link to={`/movie/${movie.id}`} key={movie.id}>
                      <div className="space-y-2 cursor-pointer">
                        <img
                          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                          alt={movie.title}
                          className="h-[180px] sm:h-[250px] md:h-[200px] lg:h-[240px] w-full object-cover rounded-lg shadow-md"
                        />
                        <p className="text-sm sm:text-base text-center">{movie.title}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
    
  )
}
