import SongRemove from "../../../components/Admin/SongRemove";
import SongsList from "../../../components/Admin/SongsList";

export default function ManageSongs() {
  return (
    <>
      <div className="py-4 text-center">
        <h3 className=" text-light fs-3">All Songs</h3>
      </div>
      <SongsList />
      <SongRemove />
    </>
  );
}
