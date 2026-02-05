'use client';

import { events } from '@/data/events';
import EventCard from './EventCard';
import EventModal from './EventModal';
import CategoryFilter from './CategoryFilter';
import { useState } from 'react';

export default function EventsPage() {
  const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);
  const [filteredEvents, setFilteredEvents] = useState(events);
  
  const handleEventClick = (event: typeof events[0]) => {
    setSelectedEvent(event);
  };
  
  const handleCloseModal = () => {
    setSelectedEvent(null);
  };
  
  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 sm:py-8 sm:px-6 lg:py-12 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Заголовок */}
        <div className="text-center mb-8 sm:mb-10 lg:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3 sm:mb-4">
            Наши события
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-xl mx-auto px-2">
            Найдите интересные мероприятия и присоединяйтесь к нашему сообществу
          </p>
        </div>
        
        {/* Фильтр категорий */}
        <CategoryFilter 
          events={events} 
          onFilter={setFilteredEvents} 
        />
        
        {/* Список событий */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 auto-rows-[minmax(380px,1fr)] sm:auto-rows-[minmax(400px,1fr)] lg:auto-rows-[minmax(420px,1fr)]">
          {filteredEvents.map((event, index) => (
            <div key={event.id} className="h-full">
            <EventCard 
              event={event} 
              onClick={() => handleEventClick(event)} 
            />
            </div>
          ))}
        </div>
        
        {/* Модальное окно */}
        <EventModal 
          event={selectedEvent} 
          onClose={handleCloseModal} 
        />
      </div>
    </div>
  );
}