
import { useState, useEffect, useCallback } from 'react';
import { TimelineEvent } from '../types';
import { persistence } from '../../../utils/persistence';

// Load initial data from external JSON file based on dataSource
const loadInitialData = async (dataSource: string = 'main'): Promise<TimelineEvent[]> => {
  try {
    const jsonFile = dataSource === 'foroossa' ? '/data-foroossa.json' : '/data.json';
    const response = await fetch(jsonFile);
    if (response.ok) {
      return await response.json();
    }
  } catch (error) {
    console.error("Failed to load initial data from JSON file:", error);
  }
  return [];
};

export const useTimeline = (dataSource: string = 'main') => {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState<string>('Tous');

  const STORAGE_KEY = `dnd_timeline_events_${dataSource}`;

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const storedEvents = await persistence.getItem(STORAGE_KEY);
        if (storedEvents) {
          setEvents(JSON.parse(storedEvents));
        } else {
          // Si rien n'est stocké, on charge les données initiales depuis le fichier JSON
          const initialEvents = await loadInitialData(dataSource);
          if (initialEvents.length > 0) {
            setEvents(initialEvents);
            // Sauvegarde les données initiales dans localStorage pour les futures visites
            await persistence.setItem(STORAGE_KEY, JSON.stringify(initialEvents));
          }
        }
      } catch (error) {
        console.error("Failed to load events:", error);
        // En cas d'erreur, on essaie quand même de charger les données initiales
        const fallbackEvents = await loadInitialData(dataSource);
        setEvents(fallbackEvents);
      } finally {
        setIsLoading(false);
      }
    };
    loadEvents();
  }, [dataSource]);

  const saveEvents = useCallback(async (updatedEvents: TimelineEvent[]) => {
    try {
      await persistence.setItem(STORAGE_KEY, JSON.stringify(updatedEvents));
    } catch (error) {
      console.error("Failed to save events:", error);
    }
  }, []);

  const addEvent = async (event: Omit<TimelineEvent, 'id' | 'timestamp'>) => {
    const newEvent: TimelineEvent = {
      ...event,
      id: `evt_${Date.now()}`,
      timestamp: Date.now(),
    };
    const updatedEvents = [...events, newEvent];
    setEvents(updatedEvents);
    await saveEvents(updatedEvents);
  };

  const updateEvent = async (updatedEvent: TimelineEvent) => {
    const updatedEvents = events.map(event =>
      event.id === updatedEvent.id ? updatedEvent : event
    );
    setEvents(updatedEvents);
    await saveEvents(updatedEvents);
  };

  const deleteEvent = async (id: string) => {
    const updatedEvents = events.filter(event => event.id !== id);
    setEvents(updatedEvents);
    await saveEvents(updatedEvents);
  };

  const exportData = async () => {
    try {
      const dataToExport = JSON.stringify(events, null, 2);
      persistence.exportToFile(dataToExport);
    } catch (error) {
      console.error("Failed to export data:", error);
      throw new Error("Erreur lors de l'exportation des données");
    }
  };

  const importData = async () => {
    return new Promise<void>((resolve, reject) => {
      persistence.importFromFile(async (data: string) => {
        try {
          const importedEvents = JSON.parse(data);
          // Validate the imported data structure
          if (Array.isArray(importedEvents) &&
              importedEvents.every(event =>
                event.id && event.title && event.description && event.region && typeof event.timestamp === 'number'
              )) {
            setEvents(importedEvents);
            await saveEvents(importedEvents);
            resolve();
          } else {
            throw new Error("Format de données invalide");
          }
        } catch (error) {
          console.error("Failed to import data:", error);
          reject(new Error("Erreur lors de l'importation des données"));
        }
      });
    });
  };

  return {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    exportData,
    importData,
    isLoading,
    selectedRegion,
    setSelectedRegion
  };
};
