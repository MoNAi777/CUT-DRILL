import React, { useState } from 'react';
import Timeline from './components/Timeline';
import Filters from './components/Filters';
import { Character } from './data/characters';

function App() {
  const [selectedPeriod, setSelectedPeriod] = useState<Character['period'] | undefined>();
  const [selectedLineage, setSelectedLineage] = useState<Character['lineage'] | undefined>();
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`${darkMode ? 'dark' : ''}`} dir="rtl">
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        {/* כותרת */}
        <header className="bg-white dark:bg-gray-800 shadow-lg">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  {darkMode ? '☀️' : '🌙'}
                </button>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  {showFilters ? 'הסתר סינון' : 'הצג סינון'}
                </button>
              </div>
              <div className="text-right">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                  ציר זמן תנ"כי אינטראקטיבי
                </h1>
                <p className="text-gray-600 dark:text-gray-300 mt-1">
                  שושלת הדורות מאדם הראשון ועד המלכים
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* תוכן ראשי */}
        <div className="flex h-[calc(100vh-80px)]">
          {/* פאנל סינון */}
          {showFilters && (
            <div className="w-80 p-6 overflow-y-auto">
              <Filters
                selectedPeriod={selectedPeriod}
                selectedLineage={selectedLineage}
                onPeriodChange={setSelectedPeriod}
                onLineageChange={setSelectedLineage}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
              />
            </div>
          )}

          {/* ציר הזמן */}
          <div className="flex-1">
            <Timeline
              selectedPeriod={selectedPeriod}
              selectedLineage={selectedLineage}
            />
          </div>
        </div>

        {/* הוראות שימוש */}
        <div className="fixed bottom-4 left-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 max-w-sm">
          <h3 className="font-bold text-gray-800 dark:text-white mb-2 text-right">
            הוראות שימוש:
          </h3>
          <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1 text-right">
            <li>🖱️ גלול כדי להתקרב/להתרחק</li>
            <li>✋ גרור כדי להזיז את הציר</li>
            <li>👆 לחץ על בועה לפרטים נוספים</li>
            <li>🔍 השתמש בסינון לצמצום התצוגה</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
