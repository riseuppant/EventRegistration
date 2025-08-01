import React, { useState, useEffect } from 'react';
import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import EventCard from './components/EventCard.tsx';
import Modal from './components/Modal.tsx';
import eventsData from './data/events.json';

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

function App() {
  const [events] = useState<Event[]>(eventsData);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleViewDetails = (event: Event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedEvent(null), 300);
  };

  useEffect(() => {
    document.title = 'Seva Utsav - Volunteer Registration';
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-teal-600 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-in slide-in-from-bottom-8 duration-700">
              Make a Difference Today
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto animate-in slide-in-from-bottom-8 duration-700 delay-200">
              Join Seva Utsav and connect with meaningful volunteer opportunities that strengthen our community
            </p>
            <div className="animate-in slide-in-from-bottom-8 duration-700 delay-400">
              <a
                href="#events"
                className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-50 hover:scale-105 transition-all duration-200 shadow-lg"
              >
                Explore Events
              </a>
            </div>
          </div>
        </section>

        {/* Events Section */}
        <section id="events" className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Upcoming Volunteer Events
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Discover opportunities to serve your community and make lasting connections with like-minded volunteers
              </p>
            </div>

            {events.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {events.map((event, index) => (
                  <div
                    key={event.id}
                    className="animate-in slide-in-from-bottom-8 duration-700"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <EventCard
                      event={event}
                      onViewDetails={handleViewDetails}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No events available at the moment.</p>
                <p className="text-gray-500 text-sm mt-2">Please check back later for new opportunities.</p>
              </div>
            )}
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="bg-gray-100 py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Start Volunteering?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Every act of service, no matter how small, creates ripples of positive change in our community.
              Join us in making a difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#events"
                className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Browse All Events
              </a>
              <a
                href="#contact"
                className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Modal */}
      <Modal
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
}

export default App;