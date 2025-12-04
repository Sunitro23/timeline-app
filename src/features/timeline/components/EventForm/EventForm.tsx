
import React, { useState, useContext, useEffect } from 'react';
import { TimelineContext } from '../../context/TimelineContext';
import { TimelineEvent } from '../../types';
import Button from '../../../../components/Button/Button';
import './EventForm.css';

type EventFormProps = {
  eventToEdit?: TimelineEvent | null;
  onSave: () => void;
};

const EventForm: React.FC<EventFormProps> = ({ eventToEdit, onSave }) => {
  const { addEvent, updateEvent, events } = useContext(TimelineContext);

  const [title, setTitle] = useState('');
  const [region, setRegion] = useState('');
  const [description, setDescription] = useState('');
  const [structuredDescription, setStructuredDescription] = useState<{[key: string]: string}>({});
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    if (eventToEdit) {
      setTitle(eventToEdit.title);
      setRegion(eventToEdit.region);
      setDescription(eventToEdit.description);
      setStructuredDescription(eventToEdit.structuredDescription || {});
      setImageUrl(eventToEdit.imageUrl || '');
    } else {
        setTitle('');
        setRegion('');
        setDescription('');
        setStructuredDescription({});
        setImageUrl('');
    }
  }, [eventToEdit]);
  
  const existingRegions = [...new Set(events.map(e => e.region))];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !region) return;

    const eventData = {
        title,
        description,
        region,
        structuredDescription,
        imageUrl: imageUrl || undefined
    };

    if (eventToEdit) {
        await updateEvent({ ...eventToEdit, ...eventData });
    } else {
        const newEvent: Omit<TimelineEvent, 'id' | 'timestamp'> = eventData;
        await addEvent(newEvent);
    }
    onSave();
  };

  return (
    <form onSubmit={handleSubmit} className="event-form">
      <h2>{eventToEdit ? 'Modifier un Événement' : 'Nouvel Événement'}</h2>
      <div className="form-group">
        <label htmlFor="title">Titre</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="region">Région</label>
        <input
          id="region"
          type="text"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          list="regions-datalist"
          required
        />
        <datalist id="regions-datalist">
            {existingRegions.map(r => <option key={r} value={r} />)}
        </datalist>
      </div>
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>

      <h3>Sections détaillées (Optionnel)</h3>
      <div className="form-group">
        <label htmlFor="characters-main">Personnages dans le groupe principal</label>
        <textarea
          id="characters-main"
          value={structuredDescription['Personnages dans le groupe principal'] || ''}
          onChange={(e) => setStructuredDescription({
            ...structuredDescription,
            'Personnages dans le groupe principal': e.target.value
          })}
          placeholder="Liste des personnages principaux..."
        />
      </div>
      <div className="form-group">
        <label htmlFor="characters-met">Personnages rencontrés</label>
        <textarea
          id="characters-met"
          value={structuredDescription['Personnages rencontrés'] || ''}
          onChange={(e) => setStructuredDescription({
            ...structuredDescription,
            'Personnages rencontrés': e.target.value
          })}
          placeholder="Nouveaux personnages rencontrés..."
        />
      </div>
      <div className="form-group">
        <label htmlFor="enemies">Ennemis</label>
        <textarea
          id="enemies"
          value={structuredDescription['Ennemis'] || ''}
          onChange={(e) => setStructuredDescription({
            ...structuredDescription,
            'Ennemis': e.target.value
          })}
          placeholder="Ennemis combattus..."
        />
      </div>
      <div className="form-group">
        <label htmlFor="bosses">Boss</label>
        <textarea
          id="bosses"
          value={structuredDescription['Boss'] || ''}
          onChange={(e) => setStructuredDescription({
            ...structuredDescription,
            'Boss': e.target.value
          })}
          placeholder="Boss rencontrés..."
        />
      </div>
       <div className="form-group">
        <label htmlFor="imageUrl">URL de l'image (Optionnel)</label>
        <input
          id="imageUrl"
          type="url"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="https://example.com/image.png"
        />
      </div>
      <div className="form-actions">
        <Button onClick={onSave}>Annuler</Button>
        <Button type="submit" variant="primary">Sauvegarder</Button>
      </div>
    </form>
  );
};

export default EventForm;
