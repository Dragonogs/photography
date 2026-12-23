import PropTypes from 'prop-types'

Test.propTypes = {
    setIsModalOpen: PropTypes.func.isRequired,
    imgUrl: PropTypes.string,
};

export default function Test({setIsModalOpen, imgUrl}) {
   
    const closeModal = () => {
        setIsModalOpen(false);
    };
  return (
    <div>
    this is a test
    <img src={imgUrl} alt="" onClick={closeModal} />
</div>
  )
}
