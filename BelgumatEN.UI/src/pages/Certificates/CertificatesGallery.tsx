import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import './CertificatesGallery.scss';

import imgGosReg from './assets/сertificate-of-state-registration-1.jpg';
import imgCertResult1 from './assets/test-results-humate-potassium-1.jpg';
import imgCertResult2 from './assets/test-results-humate-potassium-2.jpg';
import imgCertResult3 from './assets/test-results-humate-potassium-3.jpg';
import imgToxicProtocol1 from './assets/protocol-tests-toxicology-1.jpg';
import imgToxicProtocol2 from './assets/protocol-tests-toxicology-2.jpg';
import imgToxicProtocol3 from './assets/protocol-tests-toxicology-3.jpg';
import imgToxicProtocol4 from './assets/protocol-tests-toxicology-4.jpg';
import imgToxicProtocol5 from './assets/protocol-tests-toxicology-5.jpg';

interface Certificate {
  id: number;
  title: string;
  imageUrl: string;
  isVertical?: boolean;
}

const CertificatesGallery: React.FC = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const registrationCertificates: Certificate[] = [
    {
      id: 1,
      title: "Certificate of State Registration",
      imageUrl: imgGosReg,
      isVertical: true
    }
  ];

  const testResultsCertificates: Certificate[] = [
    {
      id: 2,
      title: "Humate Potassium Test Result Certificate 1",
      imageUrl: imgCertResult1
    },
    {
      id: 3,
      title: "Humate Potassium Test Result Certificate 2",
      imageUrl: imgCertResult2
    },
    {
      id: 4,
      title: "Humate Potassium Test Result Certificate 3",
      imageUrl: imgCertResult3
    }
  ];

  const toxicologyProtocols: Certificate[] = [
    {
      id: 5,
      title: "Toxicology Test Protocol 1",
      imageUrl: imgToxicProtocol1
    },
    {
      id: 6,
      title: "Toxicology Test Protocol 2",
      imageUrl: imgToxicProtocol2
    },
    {
      id: 7,
      title: "Toxicology Test Protocol 3",
      imageUrl: imgToxicProtocol3
    },
    {
      id: 8,
      title: "Toxicology Test Protocol 4",
      imageUrl: imgToxicProtocol4
    },
    {
      id: 9,
      title: "Toxicology Test Protocol 5",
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
      setSelectedImageIndex(0);
    }
  };

  const navigateToPrevious = () => {
    if (selectedImageIndex !== null && selectedImageIndex > 0) {
      setSelectedImageIndex(selectedImageIndex - 1);
    } else {
      setSelectedImageIndex(allCertificates.length - 1);
    }
  };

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

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  return (
    <div className="certificates-body">
      <title>Certificates - POTASSIUM HUMATE "FC"</title>
      <div className="certificates-gallery">
        {/* Header */}
        <div className="certificates-gallery__header">
          <p>
            This page contains all certificates and test protocols confirming that our product complies with legal
            requirements, has passed the necessary testing, and is completely safe to use.
            We strictly follow regulations and standards to guarantee the effectiveness and reliability of our fertilizers.
          </p>
        </div>

        {/* State Registration */}
        <div className="certificates-gallery__section">
          <h2 className="certificates-gallery__section-title">Certificate of State Registration</h2>
          <div className="certificates-gallery__single-cert">
            {registrationCertificates.map(cert => (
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

        {/* Test Results */}
        <div className="certificates-gallery__section">
          <h2 className="certificates-gallery__section-title">Humate Potassium Test Results</h2>
          <div className="certificates-gallery__grid certificates-gallery__grid--three">
            {testResultsCertificates.map(cert => (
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

        {/* Toxicology Protocols */}
        <div className="certificates-gallery__section">
          <h2 className="certificates-gallery__section-title">Toxicology Test Protocols</h2>
          <div className="certificates-gallery__grid certificates-gallery__grid--five">
            {toxicologyProtocols.map(cert => (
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

            <div className="certificates-modal__content" onClick={e => e.stopPropagation()}>
              <button
                className="certificates-modal__close"
                onClick={closeModal}
                aria-label="Close"
              >
                <X size={24} />
              </button>

              <button
                className="certificates-modal__nav certificates-modal__nav--prev"
                onClick={navigateToPrevious}
                aria-label="Previous"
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
                aria-label="Next"
              >
                <ChevronRight size={32} />
              </button>

              <div className="certificates-modal__info">
                <h3>{allCertificates[selectedImageIndex].title}</h3>
                <span className="certificates-modal__counter">
                  {selectedImageIndex + 1} of {allCertificates.length}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export { CertificatesGallery };
