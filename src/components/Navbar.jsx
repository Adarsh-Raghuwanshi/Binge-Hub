import youTubeIcon from "../assets/youtubeIcon.png";
import NavIcon from "../assets/NavIcon.png";
import userIcon from "../assets/userIcon.png";
import { Link } from "react-router";
import { setSidebarOpen, setSearchCache, setVideoList } from "../redux/slices/appSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { SEARCH_LIST_URL, SEARCH_VIDEOS_URL } from "../utils/constant";
import useVideosData from "../utils/useVideosData";

const Navbar = () => {
  const getVideoList = useVideosData();
  const [searchedText, setSearchedText] = useState("");
  const [suggestionList, setSuggestionList] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const searchCache = useSelector(state => state.app.searchCache);
  const dispatch = useDispatch();

  const getSuggestionList = async () => {
    const text = searchedText.trim();

    if (text === "") {
      setSuggestionList([]);
      return;
    }else if (searchCache[text]) {
      setSuggestionList(searchCache[text]);

    } else {
      const resp = await fetch(SEARCH_LIST_URL + searchedText);
      const data = await resp.json();

      setSuggestionList(data[1]);
      dispatch(setSearchCache({[searchedText]: data[1]}));
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      getSuggestionList();
    }, 500);

    return () => clearTimeout(timer);
  }, [searchedText]);

  const handleVideoSearch = async(text) => {
    const resp = await fetch(SEARCH_VIDEOS_URL + text);
    const data = await resp.json();

    dispatch(setVideoList(data?.items));
  }

  return (
    <div className="grid grid-flow-col p-5 shadow-lg bg-white opacity-96 sticky top-0">
      <div className="col-span-2 flex pt-1 ml-1">
        <img
          className="h-5 cursor-pointer"
          src={NavIcon}
          onClick={() => dispatch(setSidebarOpen())}
        />
        <Link to="/"><img className="h-5 ml-6 cursor-pointer" src={youTubeIcon} onClick={() => getVideoList()}/></Link>
      </div>

      <div className="col-span-9 ml-32">
        <div>
          <input
            className="w-[45%] border border-gray-400 p-1 pl-3 rounded-l-full"
            type="text"
            placeholder="Search..."
            value={searchedText}
            onChange={(e) => setSearchedText(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setShowSuggestions(false)}
          />
          <button className="border border-gray-400 p-1 px-2 rounded-r-full bg-gray-200 cursor-pointer">
            🔍
          </button>
        </div>

        {suggestionList.length > 0 && showSuggestions && (
          <div className="fixed top-14 left-112 bg-white py-2 px-1 w-[26.5rem] rounded-xl shadow-xl">
            <ul>
              {suggestionList.map((item) => (
                <li
                  key={item}
                  className="py-2 rounded-xl px-3 hover:bg-gray-100"
                  onMouseDown={() => handleVideoSearch(item)}
                >
                  🔍 &nbsp;&nbsp;{item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="col-span-1">
        <img className="h-8 cursor-pointer" src={userIcon} />
      </div>
    </div>
  );
};

export default Navbar;
