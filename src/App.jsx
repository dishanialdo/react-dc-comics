import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Jumbotron from './components/Jumbotron'
import Main from './components/Main'
import BuyComics from './components/BuyComics'
import Footer from './components/Footer'
import Characters from './pages/Characters'
import Movies from './pages/Movies'
import TV from './pages/TV'
import Games from './pages/Games'
import Collectibles from './pages/Collectibles'
import Videos from './pages/Videos'
import Fans from './pages/Fans'
import News from './pages/News'
import Shop from './pages/Shop'
function App() {
  return (
    <>
      <Header />
      <Jumbotron />

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/comics" element={<Main />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/tv" element={<TV />} />
        <Route path="/games" element={<Games />} />
        <Route path="/collectibles" element={<Collectibles />} />
        <Route path="/videos" element={<Videos />} />
        <Route path="/fans" element={<Fans />} />
        <Route path="/news" element={<News />} />
        <Route path="/shop" element={<Shop />} />
      </Routes>

      <BuyComics />
      <Footer />
    </>
  )
}

export default App