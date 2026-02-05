'use client';

import { useState, useEffect } from "react";
import { Event } from "@/types/event";
import Image from "next/image";

interface EventModalProps {
    event: Event | null;
    onClose: () => void;
}

export default function EventModal({event, onClose} : EventModalProps) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (event) {
            const timer = setTimeout(() => setIsVisible(true),10);
            return () => clearTimeout(timer);
        } else {
            setIsVisible(false);
        }
    }, [event]);

    useEffect(() => {
        const handleEsc = (e:KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };

    if (event) {
        document.addEventListener('keydown', handleEsc);
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }

    return () => {
        document.removeEventListener('keydown', handleEsc);
        document.body.style.overflow = 'auto';
    };
    }, [event, onClose]);

    if (!event) return null;

    return (
        <div
            className={`fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-2 sm:p-4
                transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
            onClick={onClose}
        >
            <div
                className={`bg-white rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-lg sm:max-w-xl md:max-w-2xl max-h-[85vh] sm:max-h-[90vh] overflow-y-auto
                            transform transition-all duration-300
                            ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Заголовок */}
                <div className="sticky top-0 bg-white z-10 p-3 sm:p-4 border-b border-gray-200 flex justify-between items-center">
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900">{event.title}</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 transition-colors"
                    >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                    </button>
                </div>

                <div className="p-4 sm:p-6">
                    {/* Изображение */}
                    <div className="relative h-48 sm:h-56 md:h-64 w-full mb-4 sm:mb-6 rounded-lg sm:rounded-xl overflow-hidden">
                        <Image
                            src={event.imageUrl}
                            alt={event.title}
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* Описание */}
                    <div className="mb-4 sm:mb-6">
                        <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-2">Описание</h3>
                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{event.fullDescription}</p>
                    </div>

                    {/* Детали */}
                    <div className="space-y-2 sm:space-y-3">
                        <DetailItem label="Дата" value={new Date(event.date).toLocaleDateString('ru-RU')}/>
                        <DetailItem label="Место" value={event.location}/>
                        <DetailItem label="Организатор" value={event.organizer}/>
                        <DetailItem label="Цена" value={`${event.price} ₽`}/>
                        <DetailItem label="Категория" value={event.category}/>
                    </div>
                </div>
            </div>
        </div>
    );
}

function DetailItem({label, value}: {label: string; value: string}) {
    return (
        <div className="grid grid-cols-[100px_1fr] sm:grid-cols-[120px_1fr] gap-3 sm:gap-4 items-center py-2 border-b border-gray-100 last:border-b-0">
            <span className="font-semibold text-gray-700 text-sm sm:text-base">{label}:</span>
            <span className="text-gray-600 text-sm sm:text-base text-right">{value}</span>
        </div>
    )
}