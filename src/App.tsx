import './App.css'
import Navbar from './components/Navbar.tsx'
import { Routes ,Route} from 'react-router-dom'
import Home from './pages/Home.tsx'
import Footer from './components/Footer.tsx'
import Trip from './pages/Trip.tsx'
import Expenses from './pages/Expenses.tsx'
import Contribution from './pages/Contribution.tsx'
import Summary from './pages/Summary.tsx'

function App() {

  return (
    <div className='mx-4' >
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/trip' element={<Trip/>}/>
        <Route path='/expenses' element={<Expenses/>}/>
        <Route path='/contribution' element={<Contribution/>}/>
        <Route path='/summary' element={<Summary/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
