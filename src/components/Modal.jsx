import React from "react";

function Modal({ children, isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        {children}
        <button onClick={onClose} className="btn mt-4 bg-red-500">
          Close
        </button>
      </div>
    </div>
  );
}

export default Modal;
