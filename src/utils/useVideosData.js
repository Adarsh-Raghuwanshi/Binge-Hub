import { setVideoList } from "../redux/slices/appSlice";
import { VIDEO_LIST_URL } from "./constant";
import { useDispatch } from "react-redux";

const useVideosData = () => {
  const dispatch = useDispatch();

  async function getVideoList() {
    const resp = await fetch(VIDEO_LIST_URL);
    const data = await resp.json();

    dispatch(setVideoList(data?.items));
  };

  return getVideoList;
};

export default useVideosData;
