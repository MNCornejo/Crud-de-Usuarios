function Modal ({ title = 'Modal', isOpen, closeModal, children }) {

  const handleClose = () => {
    closeModal()
  }

  return (
    <div className={`modal ${isOpen ? 'show-modal' : ''}`} onClick={handleClose}>
      <div className='modal__content' onClick={(e) => e.stopPropagation()}>
        <button className='close-btn' onClick={handleClose}>
          X
        </button>
        <div className='modal__body'>
          {children}
        </div>
      </div>
    </div>
  )
}
export default Modal