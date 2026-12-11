import { Button, Container, Modal, Nav, NavDropdown } from "react-bootstrap";
import NavbarTogglerSvg from "../widgets/NavbarTogglerSvg";
import { FaSearch } from "react-icons/fa";
import { BrandLogo } from "../widgets/BrandLogo";
import { websiteData } from "../../data/website";
import type { SetStateAction } from "react";

function NavbarModal({
  modalShow,
  setShow
} : { modalShow: boolean, setShow: React.Dispatch<SetStateAction<boolean>> }) {
  const routes = websiteData.route_names;

  return (
//         <div
//       className={`modal ${modalShow ? 'show' : 'show'} fade`} tabIndex={-1} aria-labelledby="staticBackdropLabel" aria-hidden={modalShow}
//     >
//     <div className="modal-dialog">
//       <div className="modal-content">
//         <div className="modal-header">
//           <h1 className="modal-title fs-5" id="exampleModalLabel">Modal title</h1>
//           <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
//         </div>
//         <div className="modal-body">
//           ...
//         </div>
//         <div className="modal-footer">
//           <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
//           <button type="button" className="btn btn-primary">Save changes</button>
//         </div>
//       </div>
//     </div>
// </div>
    <Modal show={modalShow} onHide={() => setShow(false)}>
        <Modal.Body>Wooshoo, you are reading this text in a modal!</Modal.Body>
        <Modal.Footer>

        </Modal.Footer>
    </Modal>
);
}

export default NavbarModal;