import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Footer from "../components/Footer";
import lag from "../assets/images/lag.jpg";
import aminatou from "../assets/images/aminatou.jpg";
import devfest from "../assets/images/devfest.jpg";
import award from "../assets/images/award.jpg";
import dataverse from "../assets/images/dataverse.jpg";
import dataverse2 from "../assets/images/dataverse2.jpg";
import dataverse3 from "../assets/images/dataverse3.jpg";

// Mock data - in real app, this would come from an API
const highlightsData = [
  {
    id: "1",
    date: "Oct 3, 2023",
    title: "GDG Caleb Members Secure 1st Place at Dataverse Hackathon",
    description:
      " GDG Caleb University Members showcased their skills and innovation, taking home 1st place at the Dataverse Hackathon.",
    fullDescription: "In an exciting display of technical prowess and collaborative spirit, members of GDG Caleb University emerged victorious at the prestigious Dataverse Hackathon. The team developed an innovative solution that addressed real-world data challenges, impressing judges with their creativity and technical implementation. This achievement not only highlights the growing talent within our community but also demonstrates the impact of dedicated learning and teamwork in the tech space.",
    img: dataverse2,
    gallery: [dataverse, dataverse2, dataverse3],
    color: "bg-blk",
    darkBg: true,
    location: "Virtual Event",
    participants: 25,
    organizer: "Dataverse Team",
  },
  {
    id: "2",
    date: "Aug 20, 2023",
    title: "Aminatou Tale wins at African Creativity Award",
    description:
      "Caleb Community-Owned 'Aminatou' impressed the judges and won big at the African Creativity Award.",
    fullDescription: "Aminatou Tale, a talented member of the Caleb community, made waves at the African Creativity Award ceremony. Her innovative project, which combined traditional African design elements with modern technology, captivated the audience and earned her the top prize. This victory underscores the importance of cultural heritage in contemporary creative work and inspires others in our community to pursue their artistic visions.",
    img: aminatou,
    gallery: [aminatou, award],
    color: "bg-red",
    darkBg: true,
    location: "Lagos, Nigeria",
    participants: 18,
    organizer: "African Creativity Foundation",
  },
  {
    id: "3",
    date: "Mar 10, 2023",
    title: "GDG Caleb University Launch Event",
    description:
      "The GDG Caleb University Launch Event brought students together to celebrate tech, learning, and community.",
    fullDescription: "The launch of GDG Caleb University marked a significant milestone in our journey to foster technological innovation and learning. Over 200 students, faculty, and industry professionals gathered to celebrate the establishment of this vibrant community. The event featured keynote speeches, workshops, and networking opportunities that set the foundation for future collaborations and growth in the tech ecosystem.",
    img: devfest,
    gallery: [devfest, lag],
    color: "bg-yellow",
    darkBg: false,
    location: "Caleb University Campus",
    participants: 244,
    organizer: "GDG Caleb University",
  },
];

const HighlightDetails = () => {
  const [searchParams] = useSearchParams();
  const highlightId = searchParams.get("highlightId");
  const [selectedImage, setSelectedImage] = useState(null);

  const highlight = highlightsData.find(h => h.id === highlightId);

  const openImageModal = (image) => {
    setSelectedImage(image);
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      closeImageModal();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      closeImageModal();
    }
  };

  React.useEffect(() => {
    if (selectedImage) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedImage]);

  if (!highlight) {
    return (
      <>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Highlight Not Found</h1>
            <p className="text-gray-600">The requested highlight could not be found.</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-wht text-black">
        <div className="px-4 py-16 md:px-8 lg:px-16">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <div className="text-sm text-gray-600 mb-2">{highlight.date}</div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{highlight.title}</h1>
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <span>Location: {highlight.location}</span>
                <span>Participants: {highlight.participants}</span>
                <span>Organizer: {highlight.organizer}</span>
              </div>
            </div>

            {/* Main Image */}
            <div className="mb-8">
              <img
                src={highlight.img}
                alt={highlight.title}
                className="w-full h-64 md:h-96 lg:h-125 object-cover rounded-2xl"
              />
            </div>

            {/* Full Description */}
            <div className="mb-12">
              <h2 className="text-2xl font-semibold mb-4">About This Event</h2>
              <p className="text-lg leading-relaxed">{highlight.fullDescription}</p>
            </div>

            {/* Gallery */}
            {highlight.gallery && highlight.gallery.length > 1 && (
              <div className="mb-12">
                <h2 className="text-2xl font-semibold mb-4">Event Gallery</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {highlight.gallery.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`${highlight.title} - Image ${index + 1}`}
                      className="w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => openImageModal(image)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Additional Info */}
            <div className="bg-gray-50 p-6 rounded-2xl">
              <h2 className="text-2xl font-semibold mb-4">Event Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-medium mb-2">Date & Time</h3>
                  <p>{highlight.date}</p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Location</h3>
                  <p>{highlight.location}</p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Participants</h3>
                  <p>{highlight.participants} people</p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Organizer</h3>
                  <p>{highlight.organizer}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 bg-opacity-75 backdrop-blur-sm"
          onClick={handleBackdropClick}
          role="dialog"
          aria-modal="true"
          aria-labelledby="image-modal-title"
        >
          <div className="relative max-w-full max-h-full flex items-center justify-center p-4">
            <img
              src={selectedImage}
              alt="Enlarged view"
              className="max-w-full max-h-full object-contain w-full  md:w-4/5 lg:w-4/5 h-auto "
            />
            <button
              onClick={closeImageModal}
              className="absolute top-2 right-2 bg-black/50 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-75 transition-colors"
              aria-label="Close image"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      )}

    </>
  );
};

export default HighlightDetails;