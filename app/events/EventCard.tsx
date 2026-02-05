'use client';

import Image from 'next/image';
import { Event } from '@/types/event';
import { useState } from 'react';

interface EventCardProps {
  event: Event;
  onClick: () => void;
}

export default function EventCard({ event, onClick }: EventCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer 
                hover:shadow-xl transition-all duration-300 ease-in-out
                hover:scale-[1.02] transform h-full flex flex-col"
    >
      {/* Изображение - адаптивная высота */}
      <div className="relative h-40 sm:h-48 md:h-52 w-full bg-gray-200">
        {imageError ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-gray-500 text-xs sm:text-sm">Изображение недоступно</span>
          </div>
        ) : (
          <Image
            src={event.imageUrl}
            alt={event.title}
            fill
            className="object-cover"
            onError={() => setImageError(true)}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        )}
      </div>
      
      {/* Контент */}
      <div className="p-3 sm:p-4 flex flex-col flex-1">
        <div>
          <h3 className="text-2xl sm:text-lg s font-bold text-gray-900 mb-2 line-clamp-2">
            {event.title}
          </h3>
          <p className="text-base lg:text-sm text-gray-600 mb-3 sm:mb-4 line-clamp-3">
            {event.shortDescription}
          </p>
        </div>
        
        <div className="mt-auto pt-2 sm:pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <span className="text-[10px] sm:text-xs font-semibold bg-blue-100 text-blue-800 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded">
              {event.category}
            </span>
            <span className="text-xs sm:text-sm text-gray-500">
              {new Date(event.date).toLocaleDateString('ru-RU')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}