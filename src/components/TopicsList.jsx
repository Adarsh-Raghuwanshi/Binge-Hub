import TopicBtn from "./TopicBtn";

const TopicsList = () => {
  const topicList = [
    "All",
    "Gaming",
    "News",
    "Trending",
    "Live",
    "Cricket",
    "Cooking",
    "Songs",
    "News",
    "Trending",
    "Live",
    "Cricket",
    "Cooking",
    "Songs",
  ];

  return (
    <div className="flex pl-4 gap-4">
      {topicList.map((title, indx) => (
        <TopicBtn key={indx} title={title} />
      ))}
    </div>
  );
};

export default TopicsList;
