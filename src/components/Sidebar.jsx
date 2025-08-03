import { useSelector } from "react-redux";

const Sidebar = () => {
  const sidebarOpen = useSelector(state => state.app.sidebarOpen);

  return (
    (sidebarOpen && <div className="p-4 shadow-lg min-h-[89vh]">
      <ul>
        <li>Home</li>
        <li>Shorts</li>
        <li>Videos</li>
        <li>Live</li>
      </ul>
      <h1 className="font-bold mt-4">Subscriptions</h1>
      <ul>
        <li>Music</li>
        <li>Sports</li>
        <li>Gaming</li>
        <li>Movies</li>
      </ul>
      <h1 className="font-bold mt-4">Watch Later</h1>
      <ul>
        <li>Music</li>
        <li>Sports</li>
        <li>Gaming</li>
        <li>Movies</li>
      </ul>
    </div>)
  );
};

export default Sidebar;
