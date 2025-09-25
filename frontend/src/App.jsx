import Nav from "./components/Nav";
import "./App.css";
import Hero from "./components/Hero";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Main from "./components/Main";
function App() {
  return (
    <>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/generate" element={<Main />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
