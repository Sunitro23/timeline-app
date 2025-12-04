
import React, { useState } from 'react';
import './App.css';
import { TimelineProvider } from './features/timeline/context/TimelineContext';
import Header from './components/Header/Header';
import Timeline from './features/timeline/components/Timeline';
import { TimelineEvent } from './features/timeline/types';
import EventForm from './features/timeline/components/EventForm/EventForm';
import Modal from './components/Modal/Modal';
import Button from './components/Button/Button';
import RegionFilter from './features/timeline/components/RegionFilter/RegionFilter';

function App() {
  const [activeTab, setActiveTab] = useState<'main' | 'foroossa'>('main');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<TimelineEvent | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [detailEvent, setDetailEvent] = useState<TimelineEvent | null>(null);

  const handleAddEventClick = () => {
    setEditingEvent(null);
    setIsModalOpen(true);
  };

  const handleEditEvent = (event: TimelineEvent) => {
    setEditingEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingEvent(null);
  };

  const handleCloseDetailModal = () => {
    setIsDetailModalOpen(false);
    setDetailEvent(null);
  };

  const handleExpandEvent = (event: TimelineEvent) => {
    setDetailEvent(event);
    setIsDetailModalOpen(true);
  };

  return (
    <div className="App">
      <Header title="Dark & Dismal" />

      {/* Tabs */}
      <div className="tabs">
        <button
          className={`tab-button ${activeTab === 'main' ? 'active' : ''}`}
          onClick={() => setActiveTab('main')}
        >
          Chronique des Morts-Vivants
        </button>
        <button
          className={`tab-button ${activeTab === 'foroossa' ? 'active' : ''}`}
          onClick={() => setActiveTab('foroossa')}
        >
          L'Avènement du Roi de Forossa
        </button>
      </div>

      <TimelineProvider key={activeTab} dataSource={activeTab}>
        <main>
          <div className="controls-container">
            <RegionFilter />
            <Button onClick={handleAddEventClick} variant="primary">
              Ajouter un Événement
            </Button>
          </div>
          <Timeline onEditEvent={handleEditEvent} onExpandEvent={handleExpandEvent} />
        </main>
        <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
          <EventForm
            eventToEdit={editingEvent}
            onSave={handleCloseModal}
          />
        </Modal>
        <Modal isOpen={isDetailModalOpen} onClose={handleCloseDetailModal}>
          {detailEvent && (
            <div className="event-detail-modal">
              {detailEvent.imageUrl && (
                <img src={detailEvent.imageUrl} alt={detailEvent.title} className="event-detail-image" />
              )}
              <div className="event-detail-header">
                <h2>{detailEvent.title}</h2>
                <span className="event-detail-region">{detailEvent.region}</span>
              </div>
              <div className="event-detail-content">
                <p className="event-detail-description">{detailEvent.description}</p>

                {detailEvent.structuredDescription && Object.keys(detailEvent.structuredDescription).length > 0 && (
                  <div className="structured-sections">
                    {Object.entries(detailEvent.structuredDescription).map(([section, content]) => (
                      content.trim() && (
                        <div key={section} className="structured-section">
                          <h3 className="section-title">{section}</h3>
                          <p className="section-content">{content}</p>
                        </div>
                      )
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </Modal>
      </TimelineProvider>
    </div>
  );
}

export default App;
