import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faUser,
  faFileLines,
  faEnvelope,
} from "@fortawesome/free-regular-svg-icons";
import {
  faGear,
  faLaptopCode,
  faBars,
} from "@fortawesome/free-solid-svg-icons";
const Navbar = () => {
  return (
    <nav className="flex justify-between items-center m-auto text-white p-2 pl-4 bg-[#000000] nav-body">
      <div className="flex gap-2 items-center">
        {/* <FontAwesomeIcon icon={faBars} /> */}
        <div className="flex items-center gap-2">
          <FontAwesomeIcon
            icon={faLaptopCode}
            className="text-xl px-1 py-2 rounded-2xl"
          />
          <div>
            <h1 className="pb-0 mb-0">Prashant Singh</h1>
            <h2 className="pt-0 mt-0 text-xs text-gray-300 ">Frontend Developer</h2>
          </div>
        </div>
      </div>
      <ul className="flex gap-8 cursor-pointer bg-[#44444E] px-5 py-2 rounded-full ul-body text-gray-200">
        <li>
          <FontAwesomeIcon icon={faHouse} /> Home
        </li>
        <li>
          {" "}
          <FontAwesomeIcon icon={faUser} /> About
        </li>
        <li>
          <FontAwesomeIcon icon={faGear} /> Skills
        </li>
        <li>
          {" "}
          <FontAwesomeIcon icon={faFileLines} /> Projects
        </li>
        <li>
          {" "}
          <FontAwesomeIcon icon={faEnvelope} /> Contact
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
