import axios from "axios";
import useSWR from "swr";

// const apiURL = `${process.env.BASE_URL}`;
export const fetcher = async (url) =>
  await axios.get(url).then((res) => {
    return res.data.songs.reverse();
  });

export default function usePlaylistFetcher(email) {
  return useSWR(`/api/user/playlist?email=${email}`, fetcher, {
    // revalidateOnFocus: false
  });
}
