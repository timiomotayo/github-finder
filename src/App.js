import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import User from "./pages/User";
import Notfound from "./pages/Notfound";
import { GithubProvider } from "./context/github/GithubContext";
import { AlertProvider } from "./context/alert/AlertContext";
import Alert from "./components/layout/Alert";

export default function App() {
  return (
    <GithubProvider>
      <AlertProvider>
        <Router>
          <div className="flex flex-col justify-between min-h-screen overflow-x-hidden">
            <div className="flex flex-col flex-grow w-full mx-auto">  {/*I added this div to be a sub-container so as to fix the weird space on the right side of the page on Samsung s9+ screen*/}

              <Navbar />

              <main className="container mx-auto px-3 pb-12 flex-grow pt-20">
                <Alert />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/user/:login" element={<User />} />
                  <Route path="/notfound" element={<Notfound />} />
                  <Route path="/*" element={<Notfound />} />
                </Routes>
              </main>
              
              <Footer />
            </div>
          </div>
        </Router>
      </AlertProvider>
    </GithubProvider>
  );
}

