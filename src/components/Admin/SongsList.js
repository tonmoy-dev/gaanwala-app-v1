import axios from "axios";
import Table from "react-bootstrap/Table";
import useSWR from "swr";
import useDashboardStore from "../../services/stores/dashboardStore";
import useSongsFetcher from "../../hooks/useSongsFetcher";

function SongsList() {
  const { setStaticModal, setSongId } = useDashboardStore((state) => state);
  const toggleShow = (id) => {
    setStaticModal();
    setSongId(id);
  };

  const { data, isLoading, isValidating } = useSongsFetcher();

  return (
    <Table
      className="text-light text-center border border-1"
      style={{ backgroundColor: "rgb(61 68 82)" }}
    >
      <thead>
        <tr>
          <th>Song Category</th>
          <th>Song Name</th>
          <th>Song Cost</th>
          <th>Manage Song</th>
        </tr>
      </thead>
      <tbody>
        {(!isLoading || !isValidating) &&
          data?.map((data) => (
            <tr key={data._id}>
              <td>{data?.song_category}</td>
              <td>{data?.song_title}</td>
              <td>{data?.song_cost}</td>
              <td>
                <button
                  onClick={() => toggleShow(data._id)}
                  className="btn btn-danger"
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
      </tbody>
    </Table>
  );
}

export default SongsList;
