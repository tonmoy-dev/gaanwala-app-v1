import axios from 'axios';
import Table from 'react-bootstrap/Table';
import useSWR from 'swr';
import useDashboardStore from '../../services/stores/dashboardStore';

function SongsList() {
  const { setCentredModal, setSongId } = useDashboardStore(state => state);
  const toggleShow = (id) => {
    setCentredModal();
    setSongId(id);
  };

  const address = `${process.env.BASE_URL}/api/uploads/songs`;
  const fetcher = async (url) => await axios.get(url).then((res) => {
    return res.data;
  });
  const { data, error, isLoading, isValidating } = useSWR(address, fetcher, {
    revalidateOnFocus: false
  });
  return (
    <Table striped className="bg-light text-center">
      <thead>
        <tr>
          <th>Song Category</th>
          <th>Song Name</th>
          <th>Song Cost</th>
          <th>Manage Song</th>
        </tr>
      </thead>
      <tbody>
        {
          (!isLoading || !isValidating) && (data?.map(data => (
            <tr key={data._id}>
              <td>{data?.song_category}</td>
              <td>{data?.song_title}</td>
              <td>{data?.song_cost}</td>
              <td>
                <button onClick={() => toggleShow(data._id)} className="btn btn-danger">
                  Remove
                </button>
              </td>
            </tr>
          )))
        }

      </tbody>
    </Table>
  );
}

export default SongsList;
