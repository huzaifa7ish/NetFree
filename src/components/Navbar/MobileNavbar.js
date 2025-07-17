import React,{useState,useEffect,useRef} from 'react'
import { IoMdMenu, IoMdClose, IoMdSearch} from "react-icons/io";
import { Link } from 'react-router-dom';
import api from '../../Axios/api';

export default function MobileNavbar() {

    const [showMenu, setShowMenu] = useState(false);

    const toggleMenu = () => {
      setShowMenu(!showMenu);
    };


     const [showSearch, setShowSearch] = useState(false);

    const toggleSearch = () => {
      setShowSearch(!showSearch);
    };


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
    <div className='md:hidden w-full fixed z-50 p-4 bg-blue-500 text-white font-semibold'>
        <div className='flex justify-between items-center'>
        <button onClick={toggleMenu} className='text-xl'>
          {showMenu ? <IoMdClose size={30}/> : <IoMdMenu size={30}/>}
        </button>
        <div className='flex'>
        <img className='w-40 min-w-[160px] object-contain' src="./assets/images/logo.png" alt="logo" />
        </div>
        <div>
        <button onClick={toggleSearch}>
          {showSearch ? <IoMdClose size={30}/> : <IoMdSearch size={30}/>}
        </button>
        </div>
      </div>

      {showMenu && (
        <div className='mt-4'>
          <ul className='space-y-4 text-center'>
            <Link to="/trending"><li className='cursor-pointer hover:text-black transition duration-300'>Trending</li></Link>
              <li>
                          <div className="relative group">
                            <button className="cursor-pointer hover:text-black transition duration-300">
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
      )}


      {showSearch && (
        <div className="relative w-[230px] max-w-md items-center ml-14" ref={dropdownRef}>
  <form onSubmit={handleSearch} className="relative">
    <input 
      type="text" 
      placeholder="Search movies..." 
      value={query} 
      onChange={(e) => setQuery(e.target.value)} 
      className=" text-black w-full pl-4 pr-10 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
          <p className='text-sm text-black ml-2 mt-4'>{movie.title}</p>
        </li>
        </Link>
      ))}
    </ul>
  )}
</div>
      )}
    </div>
  )
}
