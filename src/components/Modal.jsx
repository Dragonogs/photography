import PropTypes from 'prop-types'

Modal.propTypes = {
    isModalOpen: PropTypes.bool.isRequired,
    setIsModalOpen: PropTypes.func.isRequired,
    imgUrl: PropTypes.string,
};

export default function Modal({isModalOpen, setIsModalOpen, imgUrl}) {
    const closeModal = () => {
        setIsModalOpen(false);
    };
  return (
    <div onClick={closeModal} className="modal" style={{display: isModalOpen ? "flex" : "none"}}>
    <img className='modal-image' src={imgUrl} alt="" />
</div>
  )
}
