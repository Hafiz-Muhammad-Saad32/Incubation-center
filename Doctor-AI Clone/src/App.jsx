import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Navebar from './Components/NaveBar.jsx';
import Footer from './Components/Footer.jsx';
import Home from './screen/Home.jsx';
export default function App(){
    return(
        <Router>
            <div className= "bg-gray-00 min-h-screen flex flex-col justify-between">     
                <Navebar />
                <div>
                    <Routes>
                        <Route path="/" element={<Home />}/>
                    </Routes>
                </div>
                <Footer />
            </div>
       </Router>
    )
}