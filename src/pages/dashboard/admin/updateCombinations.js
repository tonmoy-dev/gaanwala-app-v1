
import {
  MDBInput,
  MDBCol,
  MDBRow,
  MDBCheckbox,
  MDBBtn
} from 'mdb-react-ui-kit';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// const arr2 = [2, 1, 4];
// const arr3 = [1, 3, 2]; // 100
// const arr4 = [2, 1, 3]; // 50
// const arr5 = [1, 1, 1]; // 25

const combinations = [
  {
    slNo: 'Any',
    default: 60,
    coins: 0,
    imgSlNo: [
      '1','2','3'
    ]
  },
  {
    slNo: '1st',
    default: 30,
    coins: 25,
    imgSlNo: [
      '1','1','1'
    ]
  },
  {
    slNo: '2nd',
    default: 5,
    coins: 50,
    imgSlNo: [
      '2','1','3'
    ]
  },
  {
    slNo: '3rd',
    default: 3,
    coins: 100,
    imgSlNo: [
      '1','3','1'
    ]
  },
]

function handleSubmit(e){
  e.preventDefault();
  toast.success("Yay! Combinations Updated..", {
    position: "bottom-center",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    theme: "light",
  });
}
export default function UpdateCombinations() {
  return (
    <>
    <div className="px-3 px-sm-4 px-md-5 py-5 rounded bg-white m-3 m-md-5">
      <div className="mb-4 text-center">
        <h3 className="fs-3 mb-2">Update Combinations</h3>
        <p className="">See the combinations and adjust it from 0% to 100% with others.</p>
      </div>
      <form onSubmit={handleSubmit} className="px-3 px-md-5 py-2">
        {
          combinations.map(item => (

            <div key={item.slNo} className="row row-cols-2 border border-1 rounded align-items-center mb-2 mx-0 py-3">
              <div className="col">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <MDBInput required label={`${item.slNo} Combination`} id='typeNumber' type='number' /> <span>%</span>
                </div>
                <div className="d-flex">
                  <img className="img-fluid" width="25" src={`/assets/images/img_${item.imgSlNo[0]}.png`} alt=""/>
                  <img className="img-fluid" width="25" src={`/assets/images/img_${item.imgSlNo[1]}.png`} alt=""/>
                  <img className="img-fluid" width="25" src={`/assets/images/img_${item.imgSlNo[2]}.png`} alt=""/>
                </div>
              </div>
              <div  className="col">
                <small>It will gift {item.coins} coins and default percentage is {item.default}%.</small>
              </div>
            </div>
          ))
        }
        <button className="btn btn-danger w-100 text-capitalize mt-3" style={{fontSize:'15px'}} type='submit' block>
          Update
        </button>
      </form>
    </div>
    <ToastContainer/>
      </>
  );
}
