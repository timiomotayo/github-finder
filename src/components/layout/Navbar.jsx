import { FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

function Navbar({ title }) {
  return (
    <nav className="navbar mb-12 shadow-lg bg-neutral/90 text-neutral-content fixed top-0 left-0 right-0 z-50 backdrop-blur">
      <div className="container mx-auto">
        <div className="flex-none px-2 mx-auto"> {/*replaced mx-2 with mx-auto to fix the weird space on the right side of the page on Samsung s9+ screen*/}
          <FaGithub className="inline pr-2 text-3xl" />
          <Link to="/" className="text-lg font-bold align-middle">
            {title}
          </Link>
        </div>

        <div className="flex-1 px-2 mx-auto"> {/*replaced mx-2 with mx-auto to fix the weird space on the right side of the page on Samsung s9+ screen*/}
          <div className="flex justify-end">
            <Link to="/" className="btn btn-ghost btn-sm rounded-btn">
              Home
            </Link>
            <Link to="/about" className="btn btn-ghost btn-sm rounded-btn">
              About
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

Navbar.defaultProps = {
  title: 'Github Finder'
}

Navbar.propTypes ={
  title: PropTypes.string
}

export default Navbar;
