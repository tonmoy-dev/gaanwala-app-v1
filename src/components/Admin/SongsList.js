import Table from "react-bootstrap/Table";
import useSongsFetcher from "../../hooks/useSongsFetcher";
import { useStore } from "../../services/store";

function SongsList() {
  const { setStaticModal, setSongId } = useStore();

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
              <td>{data?.category}</td>
              <td>{data?.name}</td>
              <td>{data?.price}</td>
              <td>
                <button
                  onClick={() => toggleShow(data._id)}
                  className="btn btn-danger text-capitalize" style={{fontSize:'14px'}}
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
