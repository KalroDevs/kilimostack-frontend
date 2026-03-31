import { useState, useCallback, useEffect } from 'react';

/**
 * Custom hook for managing modal dialogs
 * @param {boolean} initialOpen - Initial state of the modal
 * @returns {Object} Modal state and control functions
 */
const useModal = (initialOpen = false) => {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const [modalData, setModalData] = useState(null);
  const [animation, setAnimation] = useState('');

  // Open modal with optional data
  const openModal = useCallback((data = null) => {
    setModalData(data);
    setAnimation('fade-in');
    setIsOpen(true);
  }, []);

  // Close modal with animation
  const closeModal = useCallback(() => {
    setAnimation('fade-out');
    setTimeout(() => {
      setIsOpen(false);
      setModalData(null);
      setAnimation('');
    }, 300);
  }, []);

  // Toggle modal state
  const toggleModal = useCallback(() => {
    if (isOpen) {
      closeModal();
    } else {
      openModal();
    }
  }, [isOpen, openModal, closeModal]);

  // Close modal on escape key press
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && isOpen) {
        closeModal();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, closeModal]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return {
    isOpen,
    modalData,
    animation,
    openModal,
    closeModal,
    toggleModal,
    setModalData
  };
};

export default useModal;