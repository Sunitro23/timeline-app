
import React, { useContext } from 'react';
import { TimelineEvent } from '../../types';
import { TimelineContext } from '../../context/TimelineContext';
import Icon from '../../../../components/Icon/Icon';
import './TimelineCard.css';

type TimelineCardProps = {
  event: TimelineEvent;
  onEdit: (event: TimelineEvent) => void;
  onExpand: (event: TimelineEvent) => void;
};

const TimelineCard: React.FC<TimelineCardProps> = ({ event, onEdit, onExpand }) => {
  const { deleteEvent } = useContext(TimelineContext);

  const handleDelete = () => {
    if (window.confirm(`Voulez-vous vraiment supprimer l'événement "${event.title}" ?`)) {
      deleteEvent(event.id);
    }
  };

  const truncatedDescription = event.description.length > 150
    ? event.description.substring(0, 150) + '...'
    : event.description;

  const shouldShowExpand = event.description.length > 150;

  return (
    <div className="timeline-card">
      {event.imageUrl && (
        <img src={event.imageUrl} alt={event.title} className="timeline-card-image" />
      )}
      <div className="timeline-card-header">
        <h3>{event.title}</h3>
        <span className="timeline-card-region">{event.region}</span>
      </div>
      <div className="timeline-card-description-container">
        <p className="timeline-card-description">{truncatedDescription}</p>
        {shouldShowExpand && (
          <button className="expand-button" onClick={() => onExpand(event)} title="Voir plus">
            <Icon name="expand" />
            Voir plus
          </button>
        )}
      </div>

      <div className="card-actions">
          <button onClick={() => onEdit(event)} title="Modifier">
            <Icon name="edit" />
          </button>
          <button onClick={handleDelete} className="delete-btn" title="Supprimer">
            <Icon name="delete" />
          </button>
      </div>
    </div>
  );
};

export default TimelineCard;
