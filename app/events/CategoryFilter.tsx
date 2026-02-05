'use client';

import { useState, useMemo, useEffect } from 'react';
import { Event } from '@/types/event';

interface CategoryFilterProps {
  events: Event[];
  onFilter: (filteredEvents: Event[]) => void;
}

export default function CategoryFilter({ events, onFilter }: CategoryFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Получаем уникальные категории
  const categories = useMemo<string[]>(() => {
    const uniqueCategories = Array.from(
      new Set(events.map((e: Event) => e.category))
    );
    return ['all', ...uniqueCategories];
  }, [events]);
  
  // Фильтрация событий
  const filteredEvents = useMemo<Event[]>(() => {
    if (selectedCategory === 'all') return events;
    return events.filter((event: Event) => event.category === selectedCategory);
  }, [events, selectedCategory]);
  
  // Передаем отфильтрованные события родителю
  useEffect(() => {
    onFilter(filteredEvents);
  }, [filteredEvents, onFilter]);
  
  return (
<div className="mb-6 sm:mb-8">
  <div className="flex flex-wrap gap-2 sm:gap-3 justify-center">
    {categories.map((category: string) => (
      <button
        key={category}
        onClick={() => setSelectedCategory(category)}
        className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-medium text-sm sm:text-base transition-all duration-200
                  ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
      >
        {category === 'all' ? 'Все' : category}
      </button>
    ))}
  </div>
</div>
  );
}