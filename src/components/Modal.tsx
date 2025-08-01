import React, { useEffect } from 'react';
import { X, Calendar, Clock, Users, MapPin, ExternalLink } from 'lucide-react';

interface Event {
  id: number;
  title: string;
  organizedBy: string;
  description: string;
  date: string;
  time: string;
  status: string;
  registerLink: string;
  backgroundImage: string;
}

interface ModalProps {
  event: Event | null;
  isOpen: boolean;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ event, isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !event) return null;

  const handleRegister = () => {
    window.open(event.registerLink, '_blank');
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 hover:bg-white rounded-full shadow-lg transition-all duration-200 hover:scale-105"
          aria-label="Close modal"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        <div className="flex flex-col lg:flex-row max-h-[90vh]">
          {/* Left Content */}
          <div className="flex-1 p-6 lg:p-8 overflow-y-auto">
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h2 id="modal-title" className="text-2xl lg:text-3xl font-bold text-gray-900 pr-8">
                  {event.title}
                </h2>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap ${
                    event.status === 'Open'
                      ? 'bg-green-100 text-green-800 border border-green-200'
                      : 'bg-red-100 text-red-800 border border-red-200'
                  }`}
                >
                  {event.status}
                </span>
              </div>
              
              <div className="flex items-center text-gray-600 mb-4">
                <Users className="w-5 h-5 mr-2" />
                <span className="font-medium">Organized by {event.organizedBy}</span>
              </div>

              {/* Event Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center text-gray-700">
                  <Calendar className="w-5 h-5 mr-3 text-blue-600" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Clock className="w-5 h-5 mr-3 text-blue-600" />
                  <span>{event.time}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Event Description</h3>
              <p className="text-gray-700 leading-relaxed">{event.description}</p>
            </div>

            {/* Action Button */}
            {event.status === 'Open' && (
              <button
                onClick={handleRegister}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium group"
              >
                <span>Register for Event</span>
                <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-transform" />
              </button>
            )}
          </div>

          {/* Right Side - Map Placeholder */}
          <div className="lg:w-96 bg-gray-100">
            <div className="h-64 lg:h-full flex flex-col items-center justify-center p-6">
              <div className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600 font-medium">Event Location</p>
                  <p className="text-gray-500 text-sm">Map will be embedded here</p>
                </div>
              </div>
              <p className="text-center text-gray-600 text-sm">
                Detailed location information will be provided upon registration
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;