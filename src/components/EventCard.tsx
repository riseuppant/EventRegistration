import React from 'react';
import { Calendar, Clock, Users } from 'lucide-react';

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

interface EventCardProps {
  event: Event;
  onViewDetails: (event: Event) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onViewDetails }) => {
  const handleRegister = () => {
    window.open(event.registerLink, '_blank');
  };

  return (
    <div className="group relative bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] overflow-hidden">
      {/* Background Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.backgroundImage}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Status Badge */}
        <div className="absolute top-4 right-4">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              event.status === 'Open'
                ? 'bg-green-100 text-green-800 border border-green-200'
                : 'bg-red-100 text-red-800 border border-red-200'
            }`}
          >
            {event.status}
          </span>
        </div>
        
        {/* Title Overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-white text-xl font-bold mb-1 line-clamp-2">
            {event.title}
          </h3>
          <div className="flex items-center text-white/90 text-sm">
            <Users className="w-4 h-4 mr-1" />
            <span>{event.organizedBy}</span>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6">
        {/* Date and Time */}
        <div className="flex items-center space-x-4 mb-4 text-gray-600">
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-2" />
            <span className="text-sm">{event.date}</span>
          </div>
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-2" />
            <span className="text-sm">{event.time}</span>
          </div>
        </div>

        {/* Description Preview */}
        <p className="text-gray-600 text-sm mb-6 line-clamp-3">
          {event.description}
        </p>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <button
            onClick={() => onViewDetails(event)}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-colors font-medium"
            aria-label={`View details for ${event.title}`}
          >
            View Details
          </button>
          
          {event.status === 'Open' ? (
            <button
              onClick={handleRegister}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              aria-label={`Register for ${event.title}`}
            >
              Register
            </button>
          ) : (
            <button
              disabled
              className="flex-1 px-4 py-2 bg-gray-300 text-gray-500 rounded-lg cursor-not-allowed font-medium"
              aria-label={`Registration closed for ${event.title}`}
            >
              Closed
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCard;