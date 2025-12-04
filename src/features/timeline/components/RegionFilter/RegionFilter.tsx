
import React, { useContext } from 'react';
import { TimelineContext } from '../../context/TimelineContext';
import './RegionFilter.css';

const RegionFilter = () => {
    const { events, selectedRegion, setSelectedRegion } = useContext(TimelineContext);

    const regions = ['Tous', ...new Set(events.map(event => event.region))];

    return (
        <div className="region-filter-container">
            <label htmlFor="region-filter">Filtrer par région:</label>
            <select
                id="region-filter"
                className='region-filter-select'
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
            >
                {regions.map(region => (
                    <option key={region} value={region}>
                        {region}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default RegionFilter;
