import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Memories from './pages/Memories'; // Import the new page
import Message from './pages/Message';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* Add this line to enable the Memories page */}
        <Route path="/memories" element={<Memories />} />
        <Route path="/message" element={<Message />} />
      </Routes>
    </Router>
  );
}

export default App;