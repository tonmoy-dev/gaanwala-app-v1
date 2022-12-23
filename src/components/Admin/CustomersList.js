import Table from "react-bootstrap/Table";
import useSongsFetcher from "../../hooks/useSongsFetcher";
import { useStore } from "../../services/store";
import axios from "axios";
import useSWR from "swr";

export default function CustomersList() {
  const cusInfoUrl = `${process.env.BASE_URL}/api/customers`;
  const fetcher = async (url) =>
    await axios.get(url).then((res) => {
      return res.data;
    });

  const { data, isLoading } = useSWR(cusInfoUrl, fetcher);

  return (
    <Table
      className="text-light text-center border border-1"
      style={{ backgroundColor: "rgb(61 68 82)" }}
    >
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Manage Customer</th>
        </tr>
      </thead>
      <tbody>
        {!isLoading &&
          data?.map((data) => (
            <tr key={data._id}>
              <td>{data?.name}</td>
              <td>{data?.email}</td>
              <td>{data?.phone}</td>
              <td>
                <button className="btn btn-danger text-capitalize" disabled>
                  Status
                </button>
              </td>
            </tr>
          ))}
      </tbody>
    </Table>
  );
}
