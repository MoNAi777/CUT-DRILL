export interface Character {
  id: string;
  name: string;
  hebrewName: string;
  birthYear: number; // שנה לפני הספירה (מספר חיובי = לפנה"ס)
  deathYear?: number;
  lifespan: number; // אורך חיים בשנים
  ageAtChildBirth?: number; // גיל בעת לידת הילד הבא
  parentId?: string;
  children?: string[];
  period: 'pre-flood' | 'post-flood' | 'patriarchs' | 'judges' | 'kings';
  lineage: 'seth' | 'cain' | 'noah' | 'abraham' | 'other';
  description?: string;
  notes?: string;
}

export const characters: Character[] = [
  // דמויות קדומות - שושלת שת (לפני המבול)
  {
    id: 'adam',
    name: 'Adam',
    hebrewName: 'אדם',
    birthYear: 4004,
    deathYear: 3074,
    lifespan: 930,
    ageAtChildBirth: 130,
    period: 'pre-flood',
    lineage: 'seth',
    description: 'האדם הראשון, נברא בשנת 4004 לפנה"ס',
    notes: 'נוצר ביום השישי לבריאה'
  },
  {
    id: 'eve',
    name: 'Eve',
    hebrewName: 'חוה',
    birthYear: 4004,
    deathYear: 3074,
    lifespan: 930,
    parentId: 'adam',
    period: 'pre-flood',
    lineage: 'seth',
    description: 'האישה הראשונה, אם כל חי',
    notes: 'נוצרה מצלע אדם'
  },
  {
    id: 'cain',
    name: 'Cain',
    hebrewName: 'קין',
    birthYear: 3874,
    lifespan: 730,
    parentId: 'adam',
    period: 'pre-flood',
    lineage: 'cain',
    description: 'הבן הבכור של אדם וחוה',
    notes: 'הרג את אחיו הבל'
  },
  {
    id: 'abel',
    name: 'Abel',
    hebrewName: 'הבל',
    birthYear: 3874,
    deathYear: 3800,
    lifespan: 74,
    parentId: 'adam',
    period: 'pre-flood',
    lineage: 'cain',
    description: 'הבן השני של אדם וחוה',
    notes: 'נהרג על ידי אחיו קין'
  },
  {
    id: 'seth',
    name: 'Seth',
    hebrewName: 'שת',
    birthYear: 3874,
    deathYear: 2962,
    lifespan: 912,
    ageAtChildBirth: 105,
    parentId: 'adam',
    children: ['enos'],
    period: 'pre-flood',
    lineage: 'seth',
    description: 'נולד כשאדם היה בן 130',
    notes: 'הבן השלישי של אדם וחוה, החליף את הבל'
  },
  {
    id: 'enos',
    name: 'Enos',
    hebrewName: 'אנוש',
    birthYear: 3769,
    deathYear: 2864,
    lifespan: 905,
    ageAtChildBirth: 90,
    parentId: 'seth',
    children: ['cainan'],
    period: 'pre-flood',
    lineage: 'seth',
    description: 'נולד כשת היה בן 105',
    notes: 'בימיו החל לקרוא בשם ה\''
  },
  {
    id: 'cainan',
    name: 'Cainan',
    hebrewName: 'קינן',
    birthYear: 3679,
    deathYear: 2769,
    lifespan: 910,
    ageAtChildBirth: 70,
    parentId: 'enos',
    children: ['mahalaleel'],
    period: 'pre-flood',
    lineage: 'seth',
    description: 'נולד כאנוש היה בן 90',
    notes: 'חי 910 שנים'
  },
  {
    id: 'mahalaleel',
    name: 'Mahalaleel',
    hebrewName: 'מהללאל',
    birthYear: 3609,
    deathYear: 2714,
    lifespan: 895,
    ageAtChildBirth: 65,
    parentId: 'cainan',
    children: ['jared'],
    period: 'pre-flood',
    lineage: 'seth',
    description: 'נולד כקינן היה בן 70',
    notes: 'חי 895 שנים'
  },
  {
    id: 'jared',
    name: 'Jared',
    hebrewName: 'ירד',
    birthYear: 3544,
    deathYear: 2582,
    lifespan: 962,
    ageAtChildBirth: 162,
    parentId: 'mahalaleel',
    children: ['enoch'],
    period: 'pre-flood',
    lineage: 'seth',
    description: 'נולד כמהללאל היה בן 65',
    notes: 'חי 962 שנים'
  },
  {
    id: 'enoch',
    name: 'Enoch',
    hebrewName: 'חנוך',
    birthYear: 3382,
    deathYear: 3017,
    lifespan: 365,
    ageAtChildBirth: 65,
    parentId: 'jared',
    children: ['methuselah'],
    period: 'pre-flood',
    lineage: 'seth',
    description: 'נולד כירד היה בן 162',
    notes: 'הועבר (Translated) בגיל 365, התהלך את האלוהים'
  },
  {
    id: 'methuselah',
    name: 'Methuselah',
    hebrewName: 'מתושלח',
    birthYear: 3317,
    deathYear: 2348,
    lifespan: 969,
    ageAtChildBirth: 187,
    parentId: 'enoch',
    children: ['lamech'],
    period: 'pre-flood',
    lineage: 'seth',
    description: 'נולד כחנוך היה בן 65',
    notes: 'הדמות המבוגרת ביותר - חי 969 שנים'
  },
  {
    id: 'lamech',
    name: 'Lamech',
    hebrewName: 'למך',
    birthYear: 3130,
    deathYear: 2353,
    lifespan: 777,
    ageAtChildBirth: 182,
    parentId: 'methuselah',
    children: ['noah'],
    period: 'pre-flood',
    lineage: 'seth',
    description: 'נולד כמתושלח היה בן 187',
    notes: 'חי 777 שנים'
  },
  {
    id: 'noah',
    name: 'Noah',
    hebrewName: 'נוח',
    birthYear: 2948,
    deathYear: 1998,
    lifespan: 950,
    ageAtChildBirth: 500,
    parentId: 'lamech',
    children: ['shem', 'ham', 'japheth'],
    period: 'post-flood',
    lineage: 'noah',
    description: 'נולד כלמך היה בן 182. המבול התרחש כשהיה בן 600 (2348 לפנה"ס)',
    notes: 'בנה את התיבה והציל את האנושות מהמבול'
  },
  // שושלת קין
  {
    id: 'irad',
    name: 'Irad',
    hebrewName: 'עירד',
    birthYear: 3800,
    lifespan: 700,
    parentId: 'cain',
    period: 'pre-flood',
    lineage: 'cain',
    description: 'מופיע בשושלת קין',
    notes: 'בנו של קין'
  },
  {
    id: 'mehujael',
    name: 'Mehujael',
    hebrewName: 'מחויאל',
    birthYear: 3700,
    lifespan: 650,
    parentId: 'irad',
    period: 'pre-flood',
    lineage: 'cain',
    description: 'מופיע בשושלת קין',
    notes: 'בנו של עירד'
  },
  {
    id: 'tubal-cain',
    name: 'Tubal-Cain',
    hebrewName: 'תובל-קין',
    birthYear: 3400,
    lifespan: 600,
    period: 'pre-flood',
    lineage: 'cain',
    description: 'מוזכר בחלק העליון של הציר',
    notes: 'לוטש כל חורש נחושת וברזל'
  },
  // דמויות אחרי המבול
  {
    id: 'shem',
    name: 'Shem',
    hebrewName: 'שם',
    birthYear: 2448,
    deathYear: 1848,
    lifespan: 600,
    ageAtChildBirth: 100,
    parentId: 'noah',
    children: ['arphaxad'],
    period: 'post-flood',
    lineage: 'noah',
    description: 'בנו של נוח. חי 350 שנים לאחר המבול',
    notes: 'אבי השמיים'
  },
  {
    id: 'ham',
    name: 'Ham',
    hebrewName: 'חם',
    birthYear: 2448,
    deathYear: 1848,
    lifespan: 600,
    parentId: 'noah',
    period: 'post-flood',
    lineage: 'noah',
    description: 'בנו של נוח',
    notes: 'אבי כנען'
  },
  {
    id: 'japheth',
    name: 'Japheth',
    hebrewName: 'יפת',
    birthYear: 2448,
    deathYear: 1848,
    lifespan: 600,
    parentId: 'noah',
    period: 'post-flood',
    lineage: 'noah',
    description: 'בנו של נוח',
    notes: 'אבי עמי אירופה'
  },
  {
    id: 'arphaxad',
    name: 'Arphaxad',
    hebrewName: 'ארפכשד',
    birthYear: 2346,
    deathYear: 1908,
    lifespan: 438,
    ageAtChildBirth: 35,
    parentId: 'shem',
    period: 'post-flood',
    lineage: 'noah',
    description: 'נולד שנתיים אחרי המבול',
    notes: 'חי 438 שנים'
  },
  // האבות
  {
    id: 'terah',
    name: 'Terah',
    hebrewName: 'תרח',
    birthYear: 2126,
    deathYear: 1921,
    lifespan: 205,
    ageAtChildBirth: 70,
    children: ['abraham'],
    period: 'patriarchs',
    lineage: 'abraham',
    description: 'חי 205 שנים',
    notes: 'אבי אברהם'
  },
  {
    id: 'abraham',
    name: 'Abraham',
    hebrewName: 'אברהם',
    birthYear: 2056,
    deathYear: 1881,
    lifespan: 175,
    ageAtChildBirth: 100,
    parentId: 'terah',
    children: ['isaac', 'ishmael'],
    period: 'patriarchs',
    lineage: 'abraham',
    description: 'נולד כתרח היה בן 70',
    notes: 'אבי האומה, נקרא אברם בתחילה'
  },
  {
    id: 'ishmael',
    name: 'Ishmael',
    hebrewName: 'ישמעאל',
    birthYear: 1970,
    deathYear: 1833,
    lifespan: 137,
    parentId: 'abraham',
    period: 'patriarchs',
    lineage: 'abraham',
    description: 'בנו של אברהם והגר',
    notes: 'חי 137 שנים'
  },
  {
    id: 'isaac',
    name: 'Isaac',
    hebrewName: 'יצחק',
    birthYear: 1956,
    deathYear: 1776,
    lifespan: 180,
    ageAtChildBirth: 60,
    parentId: 'abraham',
    children: ['jacob', 'esau'],
    period: 'patriarchs',
    lineage: 'abraham',
    description: 'נולד כשאברהם היה בן 100',
    notes: 'חי 180 שנים'
  },
  {
    id: 'jacob',
    name: 'Jacob',
    hebrewName: 'יעקב',
    birthYear: 1896,
    deathYear: 1749,
    lifespan: 147,
    parentId: 'isaac',
    period: 'patriarchs',
    lineage: 'abraham',
    description: 'נולד כשיצחק היה בן 60',
    notes: 'נקרא גם ישראל'
  },
  {
    id: 'esau',
    name: 'Esau',
    hebrewName: 'עשיו',
    birthYear: 1896,
    deathYear: 1756,
    lifespan: 140,
    parentId: 'isaac',
    period: 'patriarchs',
    lineage: 'abraham',
    description: 'נולד כשיצחק היה בן 60, תאום של יעקב',
    notes: 'מכר את בכורתו ליעקב'
  },
  // תקופת השופטים והמלוכה
  {
    id: 'samuel',
    name: 'Samuel',
    hebrewName: 'שמואל',
    birthYear: 1171,
    deathYear: 1051,
    lifespan: 120,
    period: 'judges',
    lineage: 'other',
    description: 'מוזכר במהלך תקופת השופטים',
    notes: 'נביא ושופט אחרון'
  },
  {
    id: 'saul',
    name: 'Saul',
    hebrewName: 'שאול',
    birthYear: 1095,
    deathYear: 1055,
    lifespan: 40,
    period: 'kings',
    lineage: 'other',
    description: 'תחילת תקופת המלוכה',
    notes: 'מלך ישראל הראשון'
  },
  {
    id: 'david',
    name: 'David',
    hebrewName: 'דוד',
    birthYear: 1085,
    deathYear: 1015,
    lifespan: 70,
    period: 'kings',
    lineage: 'other',
    description: 'מופיע אחרי שאול',
    notes: 'מלך ישראל השני, כתב תהילים'
  },
  {
    id: 'solomon',
    name: 'Solomon',
    hebrewName: 'שלמה',
    birthYear: 1035,
    deathYear: 975,
    lifespan: 60,
    parentId: 'david',
    period: 'kings',
    lineage: 'other',
    description: 'מופיע בהקשר לבניין המקדש (Temple), שתוארך ל-1017 לפנה"ס',
    notes: 'בנה את בית המקדש הראשון'
  }
];

// פונקציות עזר
export const getCharacterById = (id: string): Character | undefined => {
  return characters.find(char => char.id === id);
};

export const getCharactersByPeriod = (period: Character['period']): Character[] => {
  return characters.filter(char => char.period === period);
};

export const getCharactersByLineage = (lineage: Character['lineage']): Character[] => {
  return characters.filter(char => char.lineage === lineage);
};

export const getChildren = (parentId: string): Character[] => {
  return characters.filter(char => char.parentId === parentId);
};

export const getParent = (character: Character): Character | undefined => {
  if (!character.parentId) return undefined;
  return getCharacterById(character.parentId);
};
