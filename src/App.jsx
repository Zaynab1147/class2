import {BrowserRouter as Router, Routes, Route, BrowserRouter} from 'react-router-dom'
import Headphone from './component/headphone'
import Wristwatch from './component/wristwatch'
import Bag from './component/bag'
import Nav from './component/nav'

const App = () => {
  return (
  <BrowserRouter>
      <div>
        <Nav />
         <main>
           <Routes>
             <Route path="/" element={<Headphone />} />
             <Route path="/wristwatch" element={<Wristwatch />} />
             <Route path="/bag" element={<Bag />} />
           </Routes>
         </main>
    </div>
  </BrowserRouter>
    
  )
}

export default App