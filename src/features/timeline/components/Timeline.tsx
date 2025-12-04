
import React, { useContext } from 'react';
import { TimelineContext } from '../context/TimelineContext';
import TimelineCard from './TimelineCard/TimelineCard';
import { TimelineEvent } from '../types';
import './Timeline.css';

type TimelineProps = {
  onEditEvent: (event: TimelineEvent) => void;
  onExpandEvent: (event: TimelineEvent) => void;
};

const Timeline: React.FC<TimelineProps> = ({ onEditEvent, onExpandEvent }) => {
  const { filteredEvents, isLoading } = useContext(TimelineContext);

  if (isLoading) {
    return <p>Loading timeline...</p>;
  }

  if (filteredEvents.length === 0) {
      return <p style={{textAlign: 'center', color: 'var(--text-muted)', marginTop: '4rem'}}>Aucun événement à afficher pour cette région. Ajoutez-en un !</p>
  }
  
  return (
    <div className="timeline">
      {filteredEvents.map((event, index) => (
        <div key={event.id} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
          <div className="timeline-content-wrapper">
             <TimelineCard event={event} onEdit={onEditEvent} onExpand={onExpandEvent} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
