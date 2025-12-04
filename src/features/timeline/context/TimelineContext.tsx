
import React, { createContext, useMemo } from 'react';
import { useTimeline } from '../hooks/useTimeline';
import { TimelineEvent } from '../types';

type TimelineContextType = {
  events: TimelineEvent[];
  addEvent: (event: Omit<TimelineEvent, 'id' | 'timestamp'>) => Promise<void>;
  updateEvent: (event: TimelineEvent) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
  exportData: () => Promise<void>;
  importData: () => Promise<void>;
  isLoading: boolean;
  selectedRegion: string;
  setSelectedRegion: (region: string) => void;
  filteredEvents: TimelineEvent[];
};

export const TimelineContext = createContext<TimelineContextType>({
  events: [],
  addEvent: async () => {},
  updateEvent: async () => {},
  deleteEvent: async () => {},
  exportData: async () => {},
  importData: async () => {},
  isLoading: true,
  selectedRegion: 'Tous',
  setSelectedRegion: () => {},
  filteredEvents: [],
});

export const TimelineProvider: React.FC<{
  children: React.ReactNode;
  dataSource?: string;
}> = ({ children, dataSource = 'main' }) => {
  const {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    exportData,
    importData,
    isLoading,
    selectedRegion,
    setSelectedRegion,
  } = useTimeline(dataSource);

  const filteredEvents = useMemo(() => {
    const sortedEvents = [...events].sort((a,b) => a.timestamp - b.timestamp);
    if (selectedRegion === 'Tous') {
      return sortedEvents;
    }
    return sortedEvents.filter(event => event.region === selectedRegion);
  }, [events, selectedRegion]);

  const value = {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    exportData,
    importData,
    isLoading,
    selectedRegion,
    setSelectedRegion,
    filteredEvents,
  };

  return (
    <TimelineContext.Provider value={value}>
        {children}
    </TimelineContext.Provider>
  );
};
