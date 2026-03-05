import './App.css'
import LoginPage from './components/login'
import Router from "./components/router"
import Navbar from './components/Navbar'

function App() {
  return(
    <>
    <LoginPage/>
      <Navbar />
      <Router />
    </>
  )
}

export default App
