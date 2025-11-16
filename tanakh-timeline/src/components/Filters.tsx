import React from 'react';
import { Character } from '../data/characters';

interface FiltersProps {
  selectedPeriod?: Character['period'];
  selectedLineage?: Character['lineage'];
  onPeriodChange: (period?: Character['period']) => void;
  onLineageChange: (lineage?: Character['lineage']) => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

const Filters: React.FC<FiltersProps> = ({
  selectedPeriod,
  selectedLineage,
  onPeriodChange,
  onLineageChange,
  searchTerm,
  onSearchChange
}) => {
  const periods: { value: Character['period']; label: string }[] = [
    { value: 'pre-flood', label: 'לפני המבול' },
    { value: 'post-flood', label: 'אחרי המבול' },
    { value: 'patriarchs', label: 'האבות' },
    { value: 'judges', label: 'השופטים' },
    { value: 'kings', label: 'המלכים' }
  ];

  const lineages: { value: Character['lineage']; label: string }[] = [
    { value: 'seth', label: 'שושלת שת' },
    { value: 'cain', label: 'שושלת קין' },
    { value: 'noah', label: 'שושלת נוח' },
    { value: 'abraham', label: 'שושלת אברהם' },
    { value: 'other', label: 'אחרים' }
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 text-right">סינון וחיפוש</h2>

      {/* חיפוש */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
          חיפוש דמות
        </label>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="הקלד שם דמות..."
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-right"
        />
      </div>

      {/* סינון לפי תקופה */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
          תקופה
        </label>
        <div className="space-y-2">
          <button
            onClick={() => onPeriodChange(undefined)}
            className={`w-full px-4 py-2 rounded-lg text-right transition-colors ${
              !selectedPeriod
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            הכל
          </button>
          {periods.map(period => (
            <button
              key={period.value}
              onClick={() => onPeriodChange(period.value)}
              className={`w-full px-4 py-2 rounded-lg text-right transition-colors ${
                selectedPeriod === period.value
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      {/* סינון לפי שושלת */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
          שושלת
        </label>
        <div className="space-y-2">
          <button
            onClick={() => onLineageChange(undefined)}
            className={`w-full px-4 py-2 rounded-lg text-right transition-colors ${
              !selectedLineage
                ? 'bg-purple-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            הכל
          </button>
          {lineages.map(lineage => (
            <button
              key={lineage.value}
              onClick={() => onLineageChange(lineage.value)}
              className={`w-full px-4 py-2 rounded-lg text-right transition-colors ${
                selectedLineage === lineage.value
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {lineage.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Filters;
