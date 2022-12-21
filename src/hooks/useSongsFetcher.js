import axios from "axios";
import useSWR from "swr";

const apiURL = `${process.env.BASE_URL}/api/songs`;
export const fetcher = async (url) =>
  await axios.get(url).then((res) => {
    return res.data;
  });

export default function useSongsFetcher() {
  return useSWR(apiURL, fetcher, {
    // revalidateOnFocus: false
  });
}
