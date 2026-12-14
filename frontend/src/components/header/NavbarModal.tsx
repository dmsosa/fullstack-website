import { Modal } from "react-bootstrap";
import type { SetStateAction } from "react";

function NavbarModal({
  modalShow,
  setShow
} : { modalShow: boolean, setShow: React.Dispatch<SetStateAction<boolean>> }) {
  return (
    <Modal show={modalShow} onHide={() => setShow(false)}>
        <Modal.Body>Wooshoo, you are reading this text in a modal!</Modal.Body>
        <Modal.Footer>

        </Modal.Footer>
    </Modal>
);
}

export default NavbarModal;
