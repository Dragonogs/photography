import {
    BrowserRouter as Router,
    Routes,
    Route
  } from "react-router-dom";
import About from '../pages/About';
import NotFound from '../pages/NotFound';
import Gallery from '../pages/Gallery';

export default function RouteLogic() {
  return (
    <Router>
        <Routes>
            <Route path="/" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </Router>
  )
}
