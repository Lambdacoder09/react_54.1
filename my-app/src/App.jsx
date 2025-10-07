
import './App.css'
import Header1 from './components/Header.jsx'
import MainBody from './components/Mainbody.jsx'
import Footer from './components/Footer.jsx'
function App() {

  return (
    <> <div className="flex flex-col h-screen">
      <Header1 />
      <MainBody className="flex-grow " />
      <Footer />
      </div>
    </>
  )
}

export default App
