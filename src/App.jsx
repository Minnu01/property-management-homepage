import {  Routes, Route } from 'react-router-dom';
import NavigationBar from './components/NavigationBar.jsx';
import HomePage from './pages/HomePage.jsx';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'animate.css';
import 'swiper/css';
import 'swiper/css/navigation'; 
import 'swiper/css/pagination';
import {  useEffect } from 'react';
import Footer from './components/Footer.jsx';



function App() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("wowjs").then(({ WOW }) => {
        new WOW().init();
      });
    }
  }, []);

  return (
    <>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<HomePage/>} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
