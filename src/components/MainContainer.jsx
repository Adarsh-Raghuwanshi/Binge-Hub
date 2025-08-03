import TopicsList from "./TopicsList";
import VideoContainer from "./VideoContainer";

const MainContainer = () => {
  return (
    <div className="flex flex-col">
      <TopicsList />
      <VideoContainer />
    </div>
  );
};

export default MainContainer;
