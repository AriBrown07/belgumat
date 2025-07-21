import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import './CertificatesGallery.scss';
import { Navbar } from '../../components/Navbar/Navbar';
import { Footer } from '../../components/Footer/Footer';


import imgGosReg from './assets/сertificate-of-state-registration-1.png'
import imgCertResult1 from './assets/test-results-humate-potassium-1.png'
import imgCertResult2 from './assets/test-results-humate-potassium-2.png'
import imgCertResult3 from './assets/test-results-humate-potassium-3.png'
import imgToxicProtocol1 from './assets/protocol-tests-toxicology-1.png'
import imgToxicProtocol2 from './assets/protocol-tests-toxicology-2.png'
import imgToxicProtocol3 from './assets/protocol-tests-toxicology-3.png'
import imgToxicProtocol4 from './assets/protocol-tests-toxicology-4.png'
import imgToxicProtocol5 from './assets/protocol-tests-toxicology-5.png'

interface Certificate {
  id: number;
  title: string;
  imageUrl: string;
  isVertical?: boolean;
}

const CertificatesGallery: React.FC = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Sample certificates data - replace with your own images later
  const registrationCertificates: Certificate[] = [
    {
      id: 1,
      title: "Удостоверение о государственной регистрации",
      imageUrl: imgGosReg,
      isVertical: true
    }
  ];

  const testResultsCertificates: Certificate[] = [
    {
      id: 2,
      title: "Сертификат результатов испытаний гумата калия 1",
      imageUrl: imgCertResult1
    },
    {
      id: 3,
      title: "Сертификат результатов испытаний гумата калия 2",
      imageUrl: imgCertResult2
    },
    {
      id: 4,
      title: "Сертификат результатов испытаний гумата калия 3",
      imageUrl: imgCertResult3
    }
  ];

  const toxicologyProtocols: Certificate[] = [
    {
      id: 5,
      title: "Протокол испытаний токсиология 1",
      imageUrl: imgToxicProtocol1
    },
    {
      id: 6,
      title: "Протокол испытаний токсиология 2",
      imageUrl: imgToxicProtocol2
    },
    {
      id: 7,
      title: "Протокол испытаний токсиология 3",
      imageUrl: imgToxicProtocol3
    },
    {
      id: 8,
      title: "Протокол испытаний токсиология 4",
      imageUrl: imgToxicProtocol4
    },
    {
      id: 9,
      title: "Протокол испытаний токсиология 5",
      imageUrl: imgToxicProtocol5
    }
  ];

  const allCertificates = [...registrationCertificates, ...testResultsCertificates, ...toxicologyProtocols];

  const openModal = (certificateId: number) => {
    const index = allCertificates.findIndex(cert => cert.id === certificateId);
    setSelectedImageIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImageIndex(null);
  };

  const navigateToNext = () => {
    if (selectedImageIndex !== null && selectedImageIndex < allCertificates.length - 1) {
      setSelectedImageIndex(selectedImageIndex + 1);
    } else {
      setSelectedImageIndex(0); // Loop to first image
    }
  };

  const navigateToPrevious = () => {
    if (selectedImageIndex !== null && selectedImageIndex > 0) {
      setSelectedImageIndex(selectedImageIndex - 1);
    } else {
      setSelectedImageIndex(allCertificates.length - 1); // Loop to last image
    }
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!isModalOpen) return;

      if (e.key === 'Escape') {
        closeModal();
      } else if (e.key === 'ArrowRight') {
        navigateToNext();
      } else if (e.key === 'ArrowLeft') {
        navigateToPrevious();
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [isModalOpen, selectedImageIndex]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  return (
    <>

      <Navbar />
      <div className='certificates-body'>
        <div className="certificates-gallery">
          {/* Header Text Section */}
          <div className="certificates-gallery__header">
            <p>
              На этой странице представлены все сертификаты и протоколы, подтверждающие, что наша продукция
              соответствует требованиям законодательства, прошла необходимые испытания и полностью безопасна для
              применения. Мы строго соблюдаем нормы и стандарты, чтобы гарантировать эффективность и надёжность
              наших удобрений.
            </p>
          </div>

          {/* Registration Certificate Section */}
          <div className="certificates-gallery__section">
            <h2 className="certificates-gallery__section-title">Удостоверение о государственной регистрации</h2>
            <div className="certificates-gallery__single-cert">
              {registrationCertificates.map((cert) => (
                <div
                  key={cert.id}
                  className="certificates-gallery__cert certificates-gallery__cert--vertical"
                  onClick={() => openModal(cert.id)}
                >
                  <img src={cert.imageUrl} alt={cert.title} />
                </div>
              ))}
            </div>
          </div>

          {/* Test Results Section */}
          <div className="certificates-gallery__section">
            <h2 className="certificates-gallery__section-title">Сертификат результатов испытаний гумата калия</h2>
            <div className="certificates-gallery__grid certificates-gallery__grid--three">
              {testResultsCertificates.map((cert) => (
                <div
                  key={cert.id}
                  className="certificates-gallery__cert"
                  onClick={() => openModal(cert.id)}
                >
                  <img src={cert.imageUrl} alt={cert.title} />
                </div>
              ))}
            </div>
          </div>

          {/* Toxicology Protocols Section */}
          <div className="certificates-gallery__section">
            <h2 className="certificates-gallery__section-title">Протокол испытаний токсиология</h2>
            <div className="certificates-gallery__grid certificates-gallery__grid--five">
              {toxicologyProtocols.map((cert) => (
                <div
                  key={cert.id}
                  className="certificates-gallery__cert"
                  onClick={() => openModal(cert.id)}
                >
                  <img src={cert.imageUrl} alt={cert.title} />
                </div>
              ))}
            </div>
          </div>



          {/* Modal */}
          {isModalOpen && selectedImageIndex !== null && (
            <div className="certificates-modal" onClick={closeModal}>
              <div className="certificates-modal__overlay" />

              <div className="certificates-modal__content" onClick={(e) => e.stopPropagation()}>
                <button
                  className="certificates-modal__close"
                  onClick={closeModal}
                  aria-label="Закрыть"
                >
                  <X size={24} />
                </button>

                <button
                  className="certificates-modal__nav certificates-modal__nav--prev"
                  onClick={navigateToPrevious}
                  aria-label="Предыдущий"
                >
                  <ChevronLeft size={32} />
                </button>

                <div className="certificates-modal__image-container">
                  <img
                    src={allCertificates[selectedImageIndex].imageUrl}
                    alt={allCertificates[selectedImageIndex].title}
                    className="certificates-modal__image"
                  />
                </div>

                <button
                  className="certificates-modal__nav certificates-modal__nav--next"
                  onClick={navigateToNext}
                  aria-label="Следующий"
                >
                  <ChevronRight size={32} />
                </button>

                <div className="certificates-modal__info">
                  <h3>{allCertificates[selectedImageIndex].title}</h3>
                  <span className="certificates-modal__counter">
                    {selectedImageIndex + 1} из {allCertificates.length}
                  </span>
                </div>
              </div>

            </div>
          )}
          
        </div>
        
      </div>
      
      <Footer />
    </>
  );
};

export { CertificatesGallery };