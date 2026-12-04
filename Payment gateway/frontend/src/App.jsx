import Success from './pages/Success';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';

const App = () => {
 
  return (

    <div>
     

      <Routes>
              <Route path="/" element={<Home />} />
             <Route path="/success" element={<Success />} />
     </Routes>
    </div>
  

    
  );
}

export default App;