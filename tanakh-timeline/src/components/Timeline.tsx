import React, { useState, useRef } from 'react';
import { Character, characters, getParent } from '../data/characters';

interface TimelineProps {
  selectedPeriod?: Character['period'];
  selectedLineage?: Character['lineage'];
}

const Timeline: React.FC<TimelineProps> = ({ selectedPeriod, selectedLineage }) => {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [hoveredCharacter, setHoveredCharacter] = useState<Character | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const svgRef = useRef<SVGSVGElement>(null);

  // סינון דמויות לפי תקופה ושושלת
  const filteredCharacters = characters.filter(char => {
    if (selectedPeriod && char.period !== selectedPeriod) return false;
    if (selectedLineage && char.lineage !== selectedLineage) return false;
    return true;
  });

  // חישוב טווח השנים
  const minYear = Math.min(...filteredCharacters.map(c => c.deathYear || c.birthYear));
  const maxYear = Math.max(...filteredCharacters.map(c => c.birthYear));
  const yearRange = maxYear - minYear;

  // גודל ה-SVG
  const svgWidth = 2000;
  const svgHeight = 1200;
  const padding = 100;

  // המרת שנה לקואורדינטת X
  const yearToX = (year: number): number => {
    return padding + ((maxYear - year) / yearRange) * (svgWidth - 2 * padding);
  };

  // חישוב מיקום Y לכל דמות (לפי שושלת)
  const getYPosition = (character: Character): number => {
    const lineageGroups: { [key: string]: number } = {
      'seth': 200,
      'cain': 400,
      'noah': 600,
      'abraham': 800,
      'other': 1000
    };
    return lineageGroups[character.lineage] || 500;
  };

  // טיפול בגלילה (zoom)
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setZoom(prev => Math.max(0.5, Math.min(3, prev * delta)));
  };

  // טיפול בגרירה (pan)
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 0) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // ציור קו חיים לדמות
  const renderLifeLine = (character: Character) => {
    const startX = yearToX(character.birthYear);
    const endX = yearToX(character.deathYear || character.birthYear - character.lifespan);
    const y = getYPosition(character);

    return (
      <line
        key={`line-${character.id}`}
        x1={startX}
        y1={y}
        x2={endX}
        y2={y}
        stroke="#3b82f6"
        strokeWidth="3"
        opacity="0.6"
        className="transition-all duration-300"
      />
    );
  };

  // ציור קשרי משפחה (קווים מהורה לילד)
  const renderFamilyConnections = () => {
    const connections: React.ReactElement[] = [];
    
    filteredCharacters.forEach(character => {
      const parent = getParent(character);
      if (parent && filteredCharacters.includes(parent)) {
        const parentX = yearToX(parent.birthYear);
        const parentY = getYPosition(parent);
        const childX = yearToX(character.birthYear);
        const childY = getYPosition(character);

        // קו מעוקל מהורה לילד
        const midX = (parentX + childX) / 2;
        const path = `M ${parentX} ${parentY} Q ${midX} ${(parentY + childY) / 2} ${childX} ${childY}`;

        connections.push(
          <path
            key={`connection-${parent.id}-${character.id}`}
            d={path}
            stroke="#8b5cf6"
            strokeWidth="2"
            fill="none"
            opacity="0.3"
            strokeDasharray="5,5"
            className="transition-all duration-300"
          />
        );
      }
    });

    return connections;
  };

  // ציור בועה לדמות
  const renderCharacterBubble = (character: Character) => {
    const x = yearToX(character.birthYear);
    const y = getYPosition(character);
    const isSelected = selectedCharacter?.id === character.id;
    const isHovered = hoveredCharacter?.id === character.id;
    const radius = isSelected ? 25 : isHovered ? 20 : 15;

    return (
      <g
        key={`bubble-${character.id}`}
        className="cursor-pointer transition-all duration-300"
        onMouseEnter={() => setHoveredCharacter(character)}
        onMouseLeave={() => setHoveredCharacter(null)}
        onClick={() => setSelectedCharacter(character)}
      >
        {/* הילה סביב הבועה */}
        {(isSelected || isHovered) && (
          <circle
            cx={x}
            cy={y}
            r={radius + 10}
            fill="#3b82f6"
            opacity="0.2"
            className="animate-pulse"
          />
        )}
        
        {/* הבועה עצמה */}
        <circle
          cx={x}
          cy={y}
          r={radius}
          fill={isSelected ? '#3b82f6' : isHovered ? '#8b5cf6' : '#10b981'}
          stroke="#ffffff"
          strokeWidth="2"
          className="transition-all duration-300"
        />
        
        {/* שם הדמות */}
        <text
          x={x}
          y={y - radius - 10}
          textAnchor="middle"
          fill="#1f2937"
          fontSize="16"
          fontWeight="bold"
          className="pointer-events-none"
          style={{ fontFamily: 'Arial, sans-serif' }}
        >
          {character.hebrewName}
        </text>
        
        {/* שנת לידה */}
        <text
          x={x}
          y={y + radius + 20}
          textAnchor="middle"
          fill="#6b7280"
          fontSize="13"
          fontWeight="600"
          className="pointer-events-none"
        >
          {character.birthYear}
        </text>
      </g>
    );
  };

  // ציור ציר הזמן (סרגל עם סימוני שנים)
  const renderTimeAxis = () => {
    const ticks: React.ReactElement[] = [];
    const step = Math.ceil(yearRange / 20) * 100; // כל 100-500 שנים

    for (let year = Math.floor(minYear / step) * step; year <= maxYear; year += step) {
      const x = yearToX(year);
      ticks.push(
        <g key={`tick-${year}`}>
          <line
            x1={x}
            y1={50}
            x2={x}
            y2={svgHeight - 50}
            stroke="#e5e7eb"
            strokeWidth="1"
            strokeDasharray="5,5"
            opacity="0.5"
          />
          <text
            x={x}
            y={30}
            textAnchor="middle"
            fill="#6b7280"
            fontSize="14"
            fontWeight="bold"
          >
            {year}
          </text>
        </g>
      );
    }

    return ticks;
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
      {/* כפתורי בקרה */}
      <div className="absolute top-4 left-4 z-10 flex gap-2">
        <button
          onClick={() => setZoom(prev => Math.min(3, prev * 1.2))}
          className="px-4 py-2 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-colors"
        >
          ➕ זום פנימה
        </button>
        <button
          onClick={() => setZoom(prev => Math.max(0.5, prev * 0.8))}
          className="px-4 py-2 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-colors"
        >
          ➖ זום החוצה
        </button>
        <button
          onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}
          className="px-4 py-2 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-colors"
        >
          🔄 איפוס
        </button>
      </div>

      {/* פאנל מידע על דמות נבחרת */}
      {selectedCharacter && (
        <div className="absolute top-4 right-4 z-10 w-80 bg-white rounded-lg shadow-2xl p-6" dir="rtl">
          <button
            onClick={() => setSelectedCharacter(null)}
            className="absolute top-2 left-2 text-gray-500 hover:text-gray-700 text-xl"
          >
            ✕
          </button>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            {selectedCharacter.hebrewName}
          </h2>
          <p className="text-gray-600 mb-4">{selectedCharacter.name}</p>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-semibold">{selectedCharacter.birthYear} לפנה"ס</span>
              <span className="text-gray-600">שנת לידה:</span>
            </div>
            {selectedCharacter.deathYear && (
              <div className="flex justify-between items-center">
                <span className="font-semibold">{selectedCharacter.deathYear} לפנה"ס</span>
                <span className="text-gray-600">שנת פטירה:</span>
              </div>
            )}
            <div className="flex justify-between items-center">
              <span className="font-semibold">{selectedCharacter.lifespan} שנים</span>
              <span className="text-gray-600">אורך חיים:</span>
            </div>
            {selectedCharacter.ageAtChildBirth && (
              <div className="flex justify-between items-center">
                <span className="font-semibold">{selectedCharacter.ageAtChildBirth} שנים</span>
                <span className="text-gray-600">גיל בלידת הבן:</span>
              </div>
            )}
          </div>

          {selectedCharacter.description && (
            <p className="mt-4 text-gray-700 border-t pt-4">
              {selectedCharacter.description}
            </p>
          )}

          {selectedCharacter.notes && (
            <p className="mt-2 text-sm text-gray-600 italic">
              {selectedCharacter.notes}
            </p>
          )}
        </div>
      )}

      {/* ציר הזמן */}
      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{
          transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
          cursor: isDragging ? 'grabbing' : 'grab',
          transition: isDragging ? 'none' : 'transform 0.3s ease'
        }}
      >
        {/* רקע */}
        <rect width={svgWidth} height={svgHeight} fill="#fafafa" />

        {/* ציר הזמן */}
        {renderTimeAxis()}

        {/* קשרי משפחה */}
        {renderFamilyConnections()}

        {/* קווי חיים */}
        {filteredCharacters.map(renderLifeLine)}

        {/* בועות הדמויות */}
        {filteredCharacters.map(renderCharacterBubble)}

        {/* כותרות שושלות */}
        <g>
          <rect x={20} y={180} width={150} height={35} fill="#3b82f6" opacity="0.1" rx="5" />
          <text x={95} y={205} fill="#3b82f6" fontSize="20" fontWeight="bold" textAnchor="middle" style={{ fontFamily: 'Arial, sans-serif' }}>שושלת שת</text>
        </g>
        <g>
          <rect x={20} y={380} width={150} height={35} fill="#8b5cf6" opacity="0.1" rx="5" />
          <text x={95} y={405} fill="#8b5cf6" fontSize="20" fontWeight="bold" textAnchor="middle" style={{ fontFamily: 'Arial, sans-serif' }}>שושלת קין</text>
        </g>
        <g>
          <rect x={20} y={580} width={150} height={35} fill="#10b981" opacity="0.1" rx="5" />
          <text x={95} y={605} fill="#10b981" fontSize="20" fontWeight="bold" textAnchor="middle" style={{ fontFamily: 'Arial, sans-serif' }}>שושלת נוח</text>
        </g>
        <g>
          <rect x={20} y={780} width={150} height={35} fill="#f59e0b" opacity="0.1" rx="5" />
          <text x={95} y={805} fill="#f59e0b" fontSize="20" fontWeight="bold" textAnchor="middle" style={{ fontFamily: 'Arial, sans-serif' }}>האבות</text>
        </g>
        <g>
          <rect x={20} y={980} width={180} height={35} fill="#ef4444" opacity="0.1" rx="5" />
          <text x={110} y={1005} fill="#ef4444" fontSize="20" fontWeight="bold" textAnchor="middle" style={{ fontFamily: 'Arial, sans-serif' }}>שופטים ומלכים</text>
        </g>
      </svg>
    </div>
  );
};

export default Timeline;
