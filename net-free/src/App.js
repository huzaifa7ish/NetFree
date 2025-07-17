import './App.css';
import Body from './components/Home/Body';
import Carousel from './components/Home/Carousel';
import Navbar from './components/Navbar/Navbar';
import MobileNavbar from './components/Navbar/MobileNavbar';
import Info from './components/Pages/Info';
import Trending from './components/Pages/Trending'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Hollywood from './components/Pages/Hollywood';
import Bollywood from './components/Pages/Bollywood';
import Lollywood from './components/Pages/Lollywood';

function App() {
  return (
    <Router>
      <div>
        <Navbar />
        <MobileNavbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Carousel />
                <Body />
              </>
            }
          />
          <Route path="/movie/:id" element={<Info />} />
          <Route path="/trending" element={<Trending />} />
          <Route path="/hollywood" element={<Hollywood/>}/>
          <Route path="/bollywood" element={<Bollywood/>}/>
          <Route path="/lollywood" element={<Lollywood/>}/>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
