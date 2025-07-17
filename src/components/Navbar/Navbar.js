import React from 'react';
import { useState,useEffect,useRef } from 'react';
import {IoMdSearch} from "react-icons/io";
import { Link } from 'react-router-dom';
import api from '../../Axios/api';

export default function Navbar() {


  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const dropdownRef = useRef();

  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const res = await api.get(`/search/movie?query=${query}`);
      setResults(res.data.results);
    } catch (err) {
      console.error(err);
    }
  };



    useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setResults([]); // Close the dropdown
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);


  return (
    <header className='h-auto w-full fixed z-50 bg-blue-500 font-semibold text-sm lg:text-lg'>
      <nav className='flex justify-center items-center space-x-20 h-16 w-[92%]'>

        <div className='flex items-center'><Link to="/">
        <img src="./assets/images/logo.png" alt="" className='w-40'/>
        </Link>
        </div>

        <div className=''>
        <ul className='flex items-center gap-[4vw]'>
            <li>
              <div className='py-2 px-4 text-white rounded-md focus:outline-none hover:text-red-500'>
                <Link to="/trending">
                <a>Trending</a> </Link>
              </div>
            </li>
            <li>
              <div className="relative group">
                <button className="dropbtn py-2 px-4 text-white rounded-md focus:outline-none hover:text-red-500">
                  Movies
                  <i className="fa fa-caret-down"></i>
                </button>
                <div className="dropdown-content absolute hidden group-hover:block bg-blue-500 text-white text-sm shadow-lg rounded-md w-40 z-50">
                  <Link to="/hollywood"><a className="block py-2 px-4 hover:text-black hover:rounded-t-md">Hollywood</a></Link>
                  <Link to="/bollywood"><a href="/" className="block py-2 px-4 hover:text-black">Bollywood</a></Link>
                  <Link to="/lollywood"><a href="/" className="block py-2 px-4 hover:text-black hover:rounded-b-md">Lollywood</a></Link>
                </div>
              </div>
            </li>
          </ul>
        </div>


<div className="relative w-[230px] max-w-md" ref={dropdownRef}>
  <form onSubmit={handleSearch} className="relative">
    <input 
      type="text" 
      placeholder="Search movies..." 
      value={query} 
      onChange={(e) => setQuery(e.target.value)} 
      className="w-full pl-4 pr-10 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500">
      <IoMdSearch />
    </button>
  </form>

  {results.length > 0 && (
    <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded shadow-lg max-h-60 overflow-y-auto">
      {results.map(movie => (
        <Link to={`/movie/${movie.id}`} key={movie.id}>
        <li key={movie.id} className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex ">
           <img 
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt="movie.title" 
                  className='h-20 w-15 rounded-md'
                  />
          <p className='text-sm ml-2 mt-4'>{movie.title}</p>
        </li>
        </Link>
      ))}
    </ul>
  )}
</div>




  <div className="cursor-pointer text-white text-xs hover:border rounded-full w-[140px] h-[35px] flex items-center">
                    <div className="ml-2 pr-2">
                        <img src="./assets/images/icons/user (1).png" alt="" className="h-5"/>
                    </div>
                    <div className="ml-2">
                        <ul>
                            <li className="mt-1">Welcome</li>
                            <li className="mb-1">Sign in/Register</li>
                        </ul> 
                         </div>
                         </div>
      </nav>
    </header>
  )
}
