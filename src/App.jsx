import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Volume2,
  Delete,
  Trash2,
  Lock,
  Unlock,
  Plus,
  Search,
  Home,
  School,
  HeartHandshake,
  Sparkles,
  Users,
  Utensils,
  X,
  Check,
  Mic,
  Square,
  Play,
  ShieldCheck,
  UserPlus,
  Download,
  Upload,
  Eye,
  EyeOff,
  FileText,
  KeyRound,
  AlertTriangle,
  Info,
  RotateCcw,
} from 'lucide-react';

const STORAGE_KEY = 'caa_demo_v1';
const PIN_STORAGE_KEY = 'caa_demo_pin_v1';
const SESSION_MS = 2 * 60 * 1000;

const FITZGERALD_STYLES = {
  pronoun: {
    label: 'Personas / Pronombres',
    bg: 'bg-amber-100 hover:bg-amber-200 border-amber-300 text-amber-950',
  },
  verb: {
    label: 'Acciones / Verbos',
    bg: 'bg-emerald-100 hover:bg-emerald-200 border-emerald-300 text-emerald-950',
  },
  descriptor: {
    label: 'Estados / Calificadores',
    bg: 'bg-sky-100 hover:bg-sky-200 border-sky-300 text-sky-950',
  },
  noun: {
    label: 'Rutinas / Objetos / Lugares',
    bg: 'bg-orange-100 hover:bg-orange-200 border-orange-300 text-orange-950',
  },
  social: {
    label: 'Social / Regulación',
    bg: 'bg-rose-100 hover:bg-rose-200 border-rose-300 text-rose-950',
  },
  question: {
    label: 'Preguntas / Conceptos',
    bg: 'bg-violet-100 hover:bg-violet-200 border-violet-300 text-violet-950',
  },
};

const FOLDERS = [
  { id: 'casa', label: 'Rutinas Casa', icon: Home },
  { id: 'escuela', label: 'Escuela / PIE', icon: School },
  { id: 'regulacion', label: 'Decisiones y Pausa', icon: HeartHandshake },
  { id: 'juego', label: 'Intereses y Juego', icon: Sparkles },
  { id: 'personas', label: 'Equipo y Lugares', icon: Users },
  { id: 'comida', label: 'Colación y Once', icon: Utensils },
];

const CORE_WORDS = [
  { id: 'core-yo', word: 'Yo', speakText: 'Yo', category: 'pronoun', emoji: '🙋', unlocked: true },
  { id: 'core-tu', word: 'Tú', speakText: 'Tú', category: 'pronoun', emoji: '👉', unlocked: true },
  { id: 'core-quiero', word: 'Quiero', speakText: 'Quiero', category: 'verb', emoji: '🤲', unlocked: true },
  { id: 'core-no', word: 'No', speakText: 'No', category: 'social', emoji: '✋', unlocked: true },
  { id: 'core-parar', word: 'Parar', speakText: 'Parar', category: 'social', emoji: '🛑', unlocked: true },
  { id: 'core-ayuda', word: 'Ayuda', speakText: 'Necesito ayuda', category: 'verb', emoji: '🤝', unlocked: true },
  { id: 'core-ir', word: 'Ir', speakText: 'Ir', category: 'verb', emoji: '🚶', unlocked: true },
  { id: 'core-hacer', word: 'Hacer', speakText: 'Hacer', category: 'verb', emoji: '🛠️', unlocked: true },
  { id: 'core-mirar', word: 'Mirar', speakText: 'Mirar', category: 'verb', emoji: '👀', unlocked: true },
  { id: 'core-abrir', word: 'Abrir', speakText: 'Abrir', category: 'verb', emoji: '📂', unlocked: true },
  { id: 'core-mas', word: 'Más', speakText: 'Más', category: 'descriptor', emoji: '➕', unlocked: true },
  { id: 'core-terminar', word: 'Terminar', speakText: 'Terminar', category: 'verb', emoji: '✅', unlocked: true },
  { id: 'core-pausa', word: 'Pausa', speakText: 'Necesito una pausa', category: 'social', emoji: '⏸️', unlocked: true },
  { id: 'core-bien', word: 'Bien', speakText: 'Estoy bien', category: 'descriptor', emoji: '👍', unlocked: true },
  { id: 'core-cansado', word: 'Cansado', speakText: 'Estoy cansado', category: 'descriptor', emoji: '😴', unlocked: true },
  { id: 'core-diferente', word: 'Diferente', speakText: 'Algo diferente', category: 'descriptor', emoji: '🔀', unlocked: true },
  { id: 'core-si', word: 'Sí', speakText: 'Sí', category: 'social', emoji: '👌', unlocked: true },
  { id: 'core-que', word: 'Qué', speakText: 'Qué', category: 'question', emoji: '❓', unlocked: true },
  { id: 'core-donde', word: 'Dónde', speakText: 'Dónde', category: 'question', emoji: '📍', unlocked: true },
  { id: 'core-esperar', word: 'Esperar', speakText: 'Esperar un momento', category: 'verb', emoji: '⏳', unlocked: true },
];

const AUTONOMY_PHRASES = [
  { id: 'auto-1', label: 'Necesito una pausa', speak: 'Necesito una pausa por favor', emoji: '🧘', tone: 'bg-sky-100 border-sky-300 text-sky-950' },
  { id: 'auto-2', label: 'No quiero eso', speak: 'No quiero eso ahora', emoji: '🙅', tone: 'bg-rose-100 border-rose-300 text-rose-950' },
  { id: 'auto-3', label: 'Ayúdame por favor', speak: 'Ayúdame por favor', emoji: '🆘', tone: 'bg-amber-100 border-amber-300 text-amber-950' },
  { id: 'auto-4', label: 'Quiero elegir', speak: 'Quiero elegir yo', emoji: '🎯', tone: 'bg-emerald-100 border-emerald-300 text-emerald-950' },
];

const INITIAL_PERIPHERAL = {
  casa: [
    { id: 'c1', word: 'Tomar once', speakText: 'Quiero tomar once', category: 'noun', emoji: '🍞', unlocked: true },
    { id: 'c2', word: 'Baño', speakText: 'Ir al baño', category: 'noun', emoji: '🚻', unlocked: true },
    { id: 'c3', word: 'Dormir', speakText: 'Quiero dormir', category: 'verb', emoji: '🛏️', unlocked: true },
    { id: 'c4', word: 'Ducha', speakText: 'Hora de ducha', category: 'noun', emoji: '🚿', unlocked: true },
    { id: 'c5', word: 'Ropa cómoda', speakText: 'Quiero ropa cómoda', category: 'noun', emoji: '👕', unlocked: true },
    { id: 'c6', word: 'Patio', speakText: 'Ir al patio', category: 'noun', emoji: '🌿', unlocked: true },
  ],
  escuela: [
    { id: 'e1', word: 'Recreo', speakText: 'Hora de recreo', category: 'noun', emoji: '🔔', unlocked: true },
    { id: 'e2', word: 'Sala PIE', speakText: 'Ir a la sala PIE', category: 'noun', emoji: '🧩', unlocked: true },
    { id: 'e3', word: 'Audífonos', speakText: 'Necesito mis audífonos', category: 'noun', emoji: '🎧', unlocked: true },
    { id: 'e4', word: 'Lápiz', speakText: 'Necesito un lápiz', category: 'noun', emoji: '✏️', unlocked: true },
    { id: 'e5', word: 'Terminé', speakText: 'Ya terminé mi actividad', category: 'social', emoji: '🏁', unlocked: true },
    { id: 'e6', word: 'Tía / Profe', speakText: 'Tía, necesito ayuda', category: 'pronoun', emoji: '👩‍🏫', unlocked: true },
  ],
  regulacion: [
    { id: 'r1', word: 'Mucho ruido', speakText: 'Hay mucho ruido aquí', category: 'descriptor', emoji: '🔊', unlocked: true },
    { id: 'r2', word: 'Espacio solo', speakText: 'Necesito un espacio tranquilo', category: 'social', emoji: '🫧', unlocked: true },
    { id: 'r3', word: 'Respirar', speakText: 'Vamos a respirar', category: 'verb', emoji: '🌬️', unlocked: true },
    { id: 'r4', word: 'Después', speakText: 'Hacerlo después', category: 'descriptor', emoji: '⏭️', unlocked: true },
  ],
  juego: [
    { id: 'j1', word: 'Bloques', speakText: 'Jugar con bloques', category: 'noun', emoji: '🧱', unlocked: true },
    { id: 'j2', word: 'Música', speakText: 'Escuchar música', category: 'noun', emoji: '🎵', unlocked: true },
    { id: 'j3', word: 'Dibujar', speakText: 'Quiero dibujar', category: 'verb', emoji: '🖍️', unlocked: true },
    { id: 'j4', word: 'Pelota', speakText: 'Jugar a la pelota', category: 'noun', emoji: '⚽', unlocked: true },
    { id: 'j5', word: 'Cuento', speakText: 'Leer un cuento', category: 'noun', emoji: '📖', unlocked: true },
    { id: 'j6', word: 'Burbuja', speakText: 'Jugar con burbujas', category: 'noun', emoji: '🫧', unlocked: true },
  ],
  personas: [
    { id: 'p1', word: 'Mamá', speakText: 'Mamá', category: 'pronoun', emoji: '👩', unlocked: true },
    { id: 'p2', word: 'Papá', speakText: 'Papá', category: 'pronoun', emoji: '👨', unlocked: true },
    { id: 'p3', word: 'Fonoaudióloga', speakText: 'Fonoaudióloga', category: 'pronoun', emoji: '🗣️', unlocked: true },
    { id: 'p4', word: 'Plaza', speakText: 'Ir a la plaza', category: 'noun', emoji: '🌳', unlocked: true },
  ],
  comida: [
    { id: 'm1', word: 'Agüita', speakText: 'Quiero agüita', category: 'noun', emoji: '💧', unlocked: true },
    { id: 'm2', word: 'Colación', speakText: 'Hora de colación', category: 'noun', emoji: '🍎', unlocked: true },
    { id: 'm3', word: 'Fruta', speakText: 'Quiero fruta', category: 'noun', emoji: '🍌', unlocked: true },
    { id: 'm4', word: 'Yogurt', speakText: 'Quiero yogurt', category: 'noun', emoji: '🥣', unlocked: true },
    { id: 'm5', word: 'Pan', speakText: 'Quiero pan', category: 'noun', emoji: '🥖', unlocked: true },
    { id: 'm6', word: 'Jugo', speakText: 'Quiero jugo', category: 'noun', emoji: '🧃', unlocked: true },
  ],
};

const PICTOGRAM_SETS = {
  integral: {
    id: 'integral',
    name: 'Set Integral (Casa + PIE + Regulación)',
    summary: 'Equilibrio entre rutinas diarias, escuela, regulación sensorial y juego.',
    badge: 'Base recomendada',
    gridCols: 3,
    peripheral: JSON.parse(JSON.stringify(INITIAL_PERIPHERAL)),
  },
  inicial: {
    id: 'inicial',
    name: 'Set Inicial y Regulación',
    summary: 'Foco en autonomía inmediata, pausas, elección y necesidades básicas sin sobrecarga.',
    badge: 'Acceso inicial',
    gridCols: 2,
    peripheral: {
      casa: [
        { id: 'ini-c1', word: 'Tomar once', speakText: 'Quiero tomar once', category: 'noun', emoji: '🍞', unlocked: true },
        { id: 'ini-c2', word: 'Baño', speakText: 'Ir al baño', category: 'noun', emoji: '🚻', unlocked: true },
        { id: 'ini-c3', word: 'Dormir', speakText: 'Quiero dormir', category: 'verb', emoji: '🛏️', unlocked: true },
        { id: 'ini-c4', word: 'Patio', speakText: 'Ir al patio', category: 'noun', emoji: '🌿', unlocked: false },
      ],
      escuela: [
        { id: 'ini-e1', word: 'Recreo', speakText: 'Hora de recreo', category: 'noun', emoji: '🔔', unlocked: true },
        { id: 'ini-e2', word: 'Audífonos', speakText: 'Necesito mis audífonos', category: 'noun', emoji: '🎧', unlocked: true },
        { id: 'ini-e3', word: 'Tía / Profe', speakText: 'Tía, necesito ayuda', category: 'pronoun', emoji: '👩‍🏫', unlocked: true },
        { id: 'ini-e4', word: 'Sala PIE', speakText: 'Ir a la sala PIE', category: 'noun', emoji: '🧩', unlocked: false },
      ],
      regulacion: [
        { id: 'ini-r1', word: 'Pausa', speakText: 'Necesito una pausa', category: 'social', emoji: '⏸️', unlocked: true },
        { id: 'ini-r2', word: 'Mucho ruido', speakText: 'Hay mucho ruido aquí', category: 'descriptor', emoji: '🔊', unlocked: true },
        { id: 'ini-r3', word: 'Espacio solo', speakText: 'Necesito un espacio tranquilo', category: 'social', emoji: '🫧', unlocked: true },
        { id: 'ini-r4', word: 'Respirar', speakText: 'Vamos a respirar', category: 'verb', emoji: '🌬️', unlocked: true },
      ],
      juego: [
        { id: 'ini-j1', word: 'Música', speakText: 'Escuchar música', category: 'noun', emoji: '🎵', unlocked: true },
        { id: 'ini-j2', word: 'Bloques', speakText: 'Jugar con bloques', category: 'noun', emoji: '🧱', unlocked: true },
        { id: 'ini-j3', word: 'Burbuja', speakText: 'Jugar con burbujas', category: 'noun', emoji: '🫧', unlocked: true },
        { id: 'ini-j4', word: 'Cuento', speakText: 'Leer un cuento', category: 'noun', emoji: '📖', unlocked: false },
      ],
      personas: [
        { id: 'ini-p1', word: 'Mamá', speakText: 'Mamá', category: 'pronoun', emoji: '👩', unlocked: true },
        { id: 'ini-p2', word: 'Papá', speakText: 'Papá', category: 'pronoun', emoji: '👨', unlocked: true },
        { id: 'ini-p3', word: 'Plaza', speakText: 'Ir a la plaza', category: 'noun', emoji: '🌳', unlocked: true },
        { id: 'ini-p4', word: 'Fonoaudióloga', speakText: 'Fonoaudióloga', category: 'pronoun', emoji: '🗣️', unlocked: false },
      ],
      comida: [
        { id: 'ini-m1', word: 'Agüita', speakText: 'Quiero agüita', category: 'noun', emoji: '💧', unlocked: true },
        { id: 'ini-m2', word: 'Colación', speakText: 'Hora de colación', category: 'noun', emoji: '🍎', unlocked: true },
        { id: 'ini-m3', word: 'Fruta', speakText: 'Quiero fruta', category: 'noun', emoji: '🍌', unlocked: true },
        { id: 'ini-m4', word: 'Pan', speakText: 'Quiero pan', category: 'noun', emoji: '🥖', unlocked: false },
      ],
    },
  },
  escolar: {
    id: 'escolar',
    name: 'Set Escolar / Sala PIE',
    summary: 'Énfasis en anticipación de aula, materiales, cierre de actividades y apoyo sensorial.',
    badge: 'Contexto PIE',
    gridCols: 3,
    peripheral: {
      ...JSON.parse(JSON.stringify(INITIAL_PERIPHERAL)),
      escuela: [
        { id: 'esc-1', word: 'Recreo', speakText: 'Hora de recreo', category: 'noun', emoji: '🔔', unlocked: true },
        { id: 'esc-2', word: 'Sala PIE', speakText: 'Ir a la sala PIE', category: 'noun', emoji: '🧩', unlocked: true },
        { id: 'esc-3', word: 'Audífonos', speakText: 'Necesito mis audífonos', category: 'noun', emoji: '🎧', unlocked: true },
        { id: 'esc-4', word: 'Lápiz', speakText: 'Necesito un lápiz', category: 'noun', emoji: '✏️', unlocked: true },
        { id: 'esc-5', word: 'Terminé', speakText: 'Ya terminé mi actividad', category: 'social', emoji: '🏁', unlocked: true },
        { id: 'esc-6', word: 'Tía / Profe', speakText: 'Tía, necesito ayuda', category: 'pronoun', emoji: '👩‍🏫', unlocked: true },
        { id: 'esc-7', word: 'Cuaderno', speakText: 'Traer mi cuaderno', category: 'noun', emoji: '📓', unlocked: true },
        { id: 'esc-8', word: 'Turno', speakText: 'Quiero mi turno', category: 'social', emoji: '🙋‍♂️', unlocked: true },
      ],
    },
  },
  hogar: {
    id: 'hogar',
    name: 'Set Hogar y Rutinas Diarias',
    summary: 'Centrado en once, colación, descanso, higiene y espacios familiares.',
    badge: 'Vida cotidiana',
    gridCols: 3,
    peripheral: {
      ...JSON.parse(JSON.stringify(INITIAL_PERIPHERAL)),
      casa: [
        { id: 'hog-1', word: 'Tomar once', speakText: 'Quiero tomar once', category: 'noun', emoji: '🍞', unlocked: true },
        { id: 'hog-2', word: 'Baño', speakText: 'Ir al baño', category: 'noun', emoji: '🚻', unlocked: true },
        { id: 'hog-3', word: 'Dormir', speakText: 'Quiero dormir', category: 'verb', emoji: '🛏️', unlocked: true },
        { id: 'hog-4', word: 'Ducha', speakText: 'Hora de ducha', category: 'noun', emoji: '🚿', unlocked: true },
        { id: 'hog-5', word: 'Ropa cómoda', speakText: 'Quiero ropa cómoda', category: 'noun', emoji: '👕', unlocked: true },
        { id: 'hog-6', word: 'Patio', speakText: 'Ir al patio', category: 'noun', emoji: '🌿', unlocked: true },
        { id: 'hog-7', word: 'Lavarme dientes', speakText: 'Voy a lavarme los dientes', category: 'verb', emoji: '🪥', unlocked: true },
        { id: 'hog-8', word: 'Ver tele', speakText: 'Quiero ver televisión', category: 'noun', emoji: '📺', unlocked: true },
      ],
    },
  },
};

function createDemoProfiles() {
  const now = new Date().toISOString();
  return [
    {
      id: 'est-01',
      setId: 'integral',
      code: 'EST-01',
      alias: 'Mateo · 1° Básico',
      contextTag: 'PIE Escolar · Demo',
      sharedMode: false,
      gridCols: 3,
      uppercase: false,
      voiceRate: 0.95,
      voicePitch: 1.05,
      functionalNotes: 'Anticipar transiciones con 1 minuto. En recreo acepta audífonos cuando hay mucho ruido.',
      consent: {
        guardianName: 'Apoderado/a Demo (Registro Simulado)',
        updatedAt: now,
        coreProfile: true,
        photos: false,
        voiceRecordings: false,
        cloudSync: true,
      },
      peripheral: JSON.parse(JSON.stringify(PICTOGRAM_SETS.integral.peripheral)),
    },
    {
      id: 'est-02',
      setId: 'inicial',
      code: 'EST-02',
      alias: 'Sofía · Pre-kínder',
      contextTag: 'Centro Terapéutico · Demo',
      sharedMode: false,
      gridCols: 2,
      uppercase: true,
      voiceRate: 0.9,
      voicePitch: 1.15,
      functionalNotes: 'Vocabulario progresivo: se mantienen espacios vacíos para respetar ubicación motora.',
      consent: {
        guardianName: 'Tutor/a Demo · Modo Local',
        updatedAt: now,
        coreProfile: true,
        photos: false,
        voiceRecordings: true,
        cloudSync: false,
      },
      peripheral: JSON.parse(JSON.stringify(PICTOGRAM_SETS.inicial.peripheral)),
    },
    {
      id: 'est-03',
      setId: 'escolar',
      code: 'EST-03',
      alias: 'Lucas · 3° Básico',
      contextTag: 'Sala Compartida · Demo',
      sharedMode: true,
      gridCols: 3,
      uppercase: false,
      voiceRate: 1.0,
      voicePitch: 1.0,
      functionalNotes: 'En modo sala compartida se muestra únicamente código seudonimizado.',
      consent: {
        guardianName: 'Apoderado/a Demo',
        updatedAt: now,
        coreProfile: true,
        photos: false,
        voiceRecordings: false,
        cloudSync: false,
      },
      peripheral: JSON.parse(JSON.stringify(PICTOGRAM_SETS.escolar.peripheral)),
    },
  ];
}

function detectSensitiveData(text) {
  if (!text) return null;
  const rutRegex = / \d{1,2}\.?\d{3}\.?\d{3}[-–][0-9kK] /;
  const diagRegex = / (CIE[-\s]?10|DSM[-\s]?5|F\d{2}(\.\d)?|TEA|TDAH) /i;
  if (rutRegex.test(text)) {
    return 'Se detectó formato de RUT. Por privacidad (Ley 21.719) usa un alias o código (ej. EST-04).';
  }
  if (diagRegex.test(text)) {
    return 'Evita ingresar diagnósticos médicos o códigos CIE/DSM en el comunicador; regístralos solo en ficha clínica oficial.';
  }
  return null;
}

export default function App() {
  const [profiles, setProfiles] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback a demo
    }
    return createDemoProfiles();
  });

  const [activeProfileId, setActiveProfileId] = useState(() => {
    return profiles[0]?.id || 'est-01';
  });

  const [pin, setPin] = useState(() => {
    try {
      return localStorage.getItem(PIN_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const [isUnlocked, setIsUnlocked] = useState(false);
  const [remainingMs, setRemainingMs] = useState(SESSION_MS);
  const [modalType, setModalType] = useState(null);
  const [pinInput, setPinInput] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [adminTab, setAdminTab] = useState('profiles');

  const [activeFolder, setActiveFolder] = useState('casa');
  const [sentence, setSentence] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightedId, setHighlightedId] = useState(null);
  const [voices, setVoices] = useState([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState('');
  const [toast, setToast] = useState(null);

  const [recordingTargetId, setRecordingTargetId] = useState(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const [newWord, setNewWord] = useState('');
  const [newSpeakText, setNewSpeakText] = useState('');
  const [newCategory, setNewCategory] = useState('noun');
  const [newEmoji, setNewEmoji] = useState('⭐');
  const [newImageData, setNewImageData] = useState('');

  const [newAlias, setNewAlias] = useState('');
  const [newContextTag, setNewContextTag] = useState('PIE Escolar · Demo');
  const [newGridCols, setNewGridCols] = useState(3);
  const [newSetId, setNewSetId] = useState('integral');
  const [demoResetSetId, setDemoResetSetId] = useState('integral');
  const [profileWarning, setProfileWarning] = useState('');

  const fileInputRef = useRef(null);
  const importInputRef = useRef(null);

  const activeProfile = useMemo(() => {
    return profiles.find((p) => p.id === activeProfileId) || profiles[0];
  }, [profiles, activeProfileId]);

  const showToast = (msg, type = 'info') => {
    setToast({ msg, type });
    setTimeout(() => {
      setToast((prev) => (prev?.msg === msg ? null : prev));
    }, 3200);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
    } catch {
      showToast('No se pudo guardar en el almacenamiento local del navegador.', 'warn');
    }
  }, [profiles]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices() || [];
      setVoices(list);
      if (list.length > 0 && !selectedVoiceURI) {
        const clVoice = list.find((v) => v.lang && v.lang.toLowerCase().includes('es-cl'));
        const esVoice = list.find((v) => v.lang && v.lang.toLowerCase().startsWith('es'));
        setSelectedVoiceURI((clVoice || esVoice || list[0]).voiceURI);
      }
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, [selectedVoiceURI]);

  useEffect(() => {
    if (!isUnlocked) {
      setRemainingMs(SESSION_MS);
      return;
    }
    let lastActivity = Date.now();
    const bump = () => {
      lastActivity = Date.now();
    };
    window.addEventListener('pointerdown', bump);
    window.addEventListener('keydown', bump);

    const interval = setInterval(() => {
      const elapsed = Date.now() - lastActivity;
      const left = Math.max(0, SESSION_MS - elapsed);
      setRemainingMs(left);
      if (left <= 0) {
        setIsUnlocked(false);
        setModalType(null);
        showToast('Sesión administrativa bloqueada por inactividad (2 min).', 'info');
      }
    }, 500);

    return () => {
      clearInterval(interval);
      window.removeEventListener('pointerdown', bump);
      window.removeEventListener('keydown', bump);
    };
  }, [isUnlocked]);

  const speakText = (text, customAudioUrl = null) => {
    if (!text && !customAudioUrl) return;
    if (customAudioUrl && activeProfile?.consent?.voiceRecordings) {
      try {
        const audio = new Audio(customAudioUrl);
        audio.play().catch(() => speakSpeechSynthesis(text));
        return;
      } catch {
        speakSpeechSynthesis(text);
        return;
      }
    }
    speakSpeechSynthesis(text);
  };

  const speakSpeechSynthesis = (text) => {
    if (!text || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const voiceObj = voices.find((v) => v.voiceURI === selectedVoiceURI);
    if (voiceObj) {
      utter.voice = voiceObj;
      utter.lang = voiceObj.lang;
    } else {
      utter.lang = 'es-CL';
    }
    utter.rate = activeProfile?.voiceRate || 0.95;
    utter.pitch = activeProfile?.voicePitch || 1.05;
    window.speechSynthesis.speak(utter);
  };

  const updateActiveProfile = (updater) => {
    setProfiles((prev) =>
      prev.map((p) => {
        if (p.id !== activeProfile.id) return p;
        return typeof updater === 'function' ? updater(p) : { ...p, ...updater };
      })
    );
  };

  const handleSelectItem = (item) => {
    if (item.unlocked === false) return;
    const displayWord = activeProfile.uppercase ? item.word.toUpperCase() : item.word;
    const nextSentence = [...sentence, { ...item, displayWord }];
    setSentence(nextSentence);
    speakText(item.speakText || item.word, item.audioData || null);
  };

  const handleSpeakSentence = () => {
    if (sentence.length === 0) return;
    const fullPhrase = sentence.map((s) => s.speakText || s.word).join(' ');
    speakText(fullPhrase);
  };

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results = [];
    CORE_WORDS.forEach((w) => {
      if (w.word.toLowerCase().includes(q)) {
        results.push({ ...w, location: 'Núcleo fijo', folderId: null });
      }
    });
    Object.entries(activeProfile.peripheral || {}).forEach(([fId, list]) => {
      const folderMeta = FOLDERS.find((f) => f.id === fId);
      list.forEach((w) => {
        if (w.word.toLowerCase().includes(q)) {
          results.push({
            ...w,
            location: folderMeta?.label || fId,
            folderId: fId,
          });
        }
      });
    });
    return results.slice(0, 6);
  }, [searchQuery, activeProfile]);

  const handleLocateMatch = (match) => {
    if (match.folderId) {
      setActiveFolder(match.folderId);
    }
    setHighlightedId(match.id);
    setSearchQuery('');
    setTimeout(() => {
      setHighlightedId((prev) => (prev === match.id ? null : prev));
    }, 2600);
  };

  const openProtectedPanel = (targetTab = 'profiles') => {
    setAdminTab(targetTab);
    if (isUnlocked) {
      setModalType('admin');
      return;
    }
    setPinInput('');
    setNewPinInput('');
    setPinError('');
    setModalType('pin');
  };

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (!pin) {
      if (!/^\d{4}$/.test(newPinInput)) {
        setPinError('Ingresa un PIN numérico de 4 dígitos para proteger el panel.');
        return;
      }
      setPin(newPinInput);
      try {
        localStorage.setItem(PIN_STORAGE_KEY, newPinInput);
      } catch {
        // ignore
      }
      setIsUnlocked(true);
      setModalType('admin');
      showToast('PIN institucional configurado. Sesión desbloqueada por 2 minutos.', 'success');
      return;
    }
    if (pinInput === pin) {
      setIsUnlocked(true);
      setModalType('admin');
      showToast('Modo equipo desbloqueado (auto-bloqueo en 2 min).', 'success');
    } else {
      setPinError('PIN incorrecto. Verifica con el equipo responsable.');
    }
  };

  const handleLockNow = () => {
    setIsUnlocked(false);
    if (modalType === 'admin' || modalType === 'addIcon' || modalType === 'newProfile') {
      setModalType(null);
    }
    showToast('Pantalla bloqueada en modo comunicación.', 'info');
  };

  const handleToggleRecord = async (itemId, isPeripheral = true) => {
    if (!activeProfile.consent?.voiceRecordings) {
      showToast('Permiso de grabación de voz desactivado en Consentimiento (Ley 21.719).', 'warn');
      return;
    }
    if (recordingTargetId === itemId) {
      mediaRecorderRef.current?.stop();
      setRecordingTargetId(null);
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('Este navegador o contexto no permite acceso al micrófono.', 'warn');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      audioChunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64Audio = reader.result;
          if (isPeripheral) {
            updateActiveProfile((prev) => {
              const list = prev.peripheral[activeFolder] || [];
              return {
                ...prev,
                peripheral: {
                  ...prev.peripheral,
                  [activeFolder]: list.map((w) =>
                    w.id === itemId ? { ...w, audioData: base64Audio } : w
                  ),
                },
              };
            });
          }
          showToast('Grabación de voz guardada en el perfil activo.', 'success');
        };
        reader.readAsDataURL(blob);
      };
      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecordingTargetId(itemId);
    } catch {
      showToast('No se pudo activar el micrófono. Revisa permisos del navegador.', 'warn');
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!activeProfile.consent?.photos) {
      showToast('Debes activar la casilla "Fotografías reales" en Consentimiento para subir imágenes.', 'warn');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxSide = 260;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        setNewImageData(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const handleCreateCustomIcon = (e) => {
    e.preventDefault();
    if (!newWord.trim()) return;
    const sensitiveErr = detectSensitiveData(newWord);
    if (sensitiveErr) {
      showToast(sensitiveErr, 'warn');
      return;
    }
    const created = {
      id: `custom-${Date.now()}`,
      word: newWord.trim(),
      speakText: (newSpeakText || newWord).trim(),
      category: newCategory,
      emoji: newEmoji || '⭐',
      imageData: activeProfile.consent?.photos ? newImageData : '',
      unlocked: true,
    };
    updateActiveProfile((prev) => ({
      ...prev,
      peripheral: {
        ...prev.peripheral,
        [activeFolder]: [...(prev.peripheral[activeFolder] || []), created],
      },
    }));
    setNewWord('');
    setNewSpeakText('');
    setNewEmoji('⭐');
    setNewImageData('');
    setModalType(null);
    showToast(`Pictograma "${created.word}" agregado a ${FOLDERS.find((f) => f.id === activeFolder)?.label}.`, 'success');
  };

  const toggleItemUnlocked = (itemId) => {
    updateActiveProfile((prev) => ({
      ...prev,
      peripheral: {
        ...prev.peripheral,
        [activeFolder]: (prev.peripheral[activeFolder] || []).map((w) =>
          w.id === itemId ? { ...w, unlocked: w.unlocked === false ? true : false } : w
        ),
      },
    }));
  };

  const handleToggleConsent = (field) => {
    updateActiveProfile((prev) => {
      const nextVal = !prev.consent[field];
      let nextPeripheral = prev.peripheral;

      if (field === 'photos' && !nextVal) {
        nextPeripheral = Object.fromEntries(
          Object.entries(prev.peripheral || {}).map(([k, list]) => [
            k,
            list.map(({ imageData, ...rest }) => rest),
          ])
        );
        showToast('Permiso de fotos revocado: imágenes eliminadas del perfil.', 'info');
      }

      if (field === 'voiceRecordings' && !nextVal) {
        nextPeripheral = Object.fromEntries(
          Object.entries(prev.peripheral || {}).map(([k, list]) => [
            k,
            list.map(({ audioData, ...rest }) => rest),
          ])
        );
        showToast('Permiso de audio revocado: grabaciones eliminadas del perfil.', 'info');
      }

      return {
        ...prev,
        consent: {
          ...prev.consent,
          [field]: nextVal,
          updatedAt: new Date().toISOString(),
        },
        peripheral: nextPeripheral,
      };
    });
  };

  const handleApplySetToActive = (setKey) => {
    const chosen = PICTOGRAM_SETS[setKey] || PICTOGRAM_SETS.integral;
    updateActiveProfile((prev) => ({
      ...prev,
      setId: chosen.id,
      gridCols: chosen.gridCols,
      peripheral: JSON.parse(JSON.stringify(chosen.peripheral)),
    }));
    setSentence([]);
    showToast(`Set "${chosen.name}" aplicado al perfil ${activeProfile.code}.`, 'success');
  };

  const handleCreateProfile = (e) => {
    e.preventDefault();
    const check = detectSensitiveData(`${newAlias} ${newContextTag}`);
    if (check) {
      setProfileWarning(check);
      return;
    }
    const nextNum = profiles.length + 1;
    const code = `EST-0${nextNum}`;
    const chosenSet = PICTOGRAM_SETS[newSetId] || PICTOGRAM_SETS.integral;
    const created = {
      id: `est-${Date.now()}`,
      setId: chosenSet.id,
      code,
      alias: newAlias.trim() || `Estudiante ${code}`,
      contextTag: newContextTag.trim() || 'Demo Institucional',
      sharedMode: false,
      gridCols: Number(newGridCols) || chosenSet.gridCols || 3,
      uppercase: false,
      voiceRate: 0.95,
      voicePitch: 1.05,
      functionalNotes: '',
      consent: {
        guardianName: 'Pendiente de registro en ficha',
        updatedAt: new Date().toISOString(),
        coreProfile: true,
        photos: false,
        voiceRecordings: false,
        cloudSync: false,
      },
      peripheral: JSON.parse(JSON.stringify(chosenSet.peripheral)),
    };
    setProfiles((prev) => [...prev, created]);
    setActiveProfileId(created.id);
    setNewAlias('');
    setProfileWarning('');
    setModalType('admin');
    showToast(`Perfil seudonimizado ${code} creado con "${chosenSet.name}".`, 'success');
  };

  const handleExportProfile = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      framework: 'Ley 21.719 / Comunicador CAA (Demo)',
      profile: activeProfile,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portabilidad-${activeProfile.code.toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Paquete de portabilidad exportado (${activeProfile.code}).`, 'success');
  };

  const handleImportProfile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const importedProfile = parsed.profile || parsed;
        if (!importedProfile || !importedProfile.peripheral) {
          showToast('Archivo JSON no válido para portabilidad de perfil.', 'warn');
          return;
        }
        const safeCopy = {
          ...importedProfile,
          id: `imp-${Date.now()}`,
          code: importedProfile.code || `EST-${profiles.length + 1}`,
        };
        setProfiles((prev) => [...prev, safeCopy]);
        setActiveProfileId(safeCopy.id);
        showToast(`Perfil ${safeCopy.code} importado correctamente.`, 'success');
      } catch {
        showToast('Error al leer el archivo de importación.', 'warn');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleDeleteProfile = () => {
    if (profiles.length <= 1) {
      showToast('Debe mantenerse al menos un perfil activo en el demo.', 'warn');
      return;
    }
    const targetId = activeProfile.id;
    const remaining = profiles.filter((p) => p.id !== targetId);
    setProfiles(remaining);
    setActiveProfileId(remaining[0].id);
    setSentence([]);
    showToast('Perfil eliminado en cascada del dispositivo.', 'success');
  };

  const handleResetDemo = (baseSetKey = 'integral') => {
    const fresh = createDemoProfiles();
    const chosen = PICTOGRAM_SETS[baseSetKey] || PICTOGRAM_SETS.integral;
    fresh[0] = {
      ...fresh[0],
      setId: chosen.id,
      gridCols: chosen.gridCols,
      peripheral: JSON.parse(JSON.stringify(chosen.peripheral)),
    };
    setProfiles(fresh);
    setActiveProfileId(fresh[0].id);
    setSentence([]);
    showToast(`Demo restablecido con "${chosen.name}".`, 'info');
  };

  const folderItems = activeProfile.peripheral?.[activeFolder] || [];
  const gridColsClass =
    activeProfile.gridCols === 2
      ? 'grid-cols-2 md:grid-cols-3'
      : activeProfile.gridCols === 4
      ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4'
      : 'grid-cols-2 sm:grid-cols-3';

  const formatTimer = (ms) => {
    const totalSec = Math.ceil(ms / 1000);
    const m = String(Math.floor(totalSec / 60)).padStart(2, '0');
    const s = String(totalSec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900 select-none">
      <header className="bg-white border-b border-slate-200 px-3 py-2 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 bg-teal-700 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
              DEMO CAA
            </span>
            <button
              type="button"
              onClick={() => openProtectedPanel('profiles')}
              className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-xl border border-slate-300 transition"
              title="Cambiar perfil o gestionar equipo"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {activeProfile.sharedMode
                ? `${activeProfile.code} (Sala)`
                : `${activeProfile.alias} · ${activeProfile.code}`}
            </button>
          </div>

          <div className="relative flex-1 max-w-xs min-w-[170px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Modelar: ¿dónde está...?"
              className="w-full pl-8 pr-7 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            {searchMatches.length > 0 && (
              <div className="absolute left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-lg p-1.5 z-40">
                {searchMatches.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleLocateMatch(m)}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 text-left text-xs rounded-lg hover:bg-teal-50"
                  >
                    <span className="font-semibold text-slate-800">
                      {m.emoji} {m.word}
                    </span>
                    <span className="text-[11px] bg-teal-100 text-teal-800 px-2 py-0.5 rounded-full">
                      {m.location}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {isUnlocked ? (
              <>
                <span className="hidden sm:inline-flex items-center gap-1 text-xs font-mono bg-amber-100 text-amber-900 px-2.5 py-1 rounded-lg border border-amber-300">
                  {formatTimer(remainingMs)}
                </span>
                <button
                  type="button"
                  onClick={() => openProtectedPanel('profiles')}
                  className="inline-flex items-center gap-1 bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition"
                >
                  <Unlock className="w-3.5 h-3.5" />
                  Panel Equipo
                </button>
                <button
                  type="button"
                  onClick={handleLockNow}
                  className="inline-flex items-center gap-1 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold px-2.5 py-1.5 rounded-xl transition"
                  title="Bloquear modo comunicación"
                >
                  <Lock className="w-3.5 h-3.5" />
                  Bloquear
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => openProtectedPanel('profiles')}
                className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition"
              >
                <Lock className="w-3.5 h-3.5" />
                Modo Equipo / PIN
              </button>
            )}
          </div>
        </div>
      </header>

      {toast && (
        <div
          className={`fixed bottom-4 right-4 z-50 px-4 py-2.5 rounded-2xl shadow-lg text-xs font-semibold border flex items-center gap-2 ${
            toast.type === 'warn'
              ? 'bg-amber-50 border-amber-300 text-amber-950'
              : toast.type === 'success'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
              : 'bg-slate-900 border-slate-700 text-white'
          }`}
        >
          {toast.type === 'warn' ? (
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          ) : (
            <Info className="w-4 h-4 text-teal-400 shrink-0" />
          )}
          <span>{toast.msg}</span>
        </div>
      )}

      <section className="max-w-7xl w-full mx-auto px-3 pt-3">
        <div className="bg-white border border-slate-200 rounded-2xl p-2.5 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="flex-1 min-h-[68px] bg-slate-50 border border-dashed border-slate-300 rounded-xl px-3 py-2 flex items-center gap-2 overflow-x-auto">
            {sentence.length === 0 ? (
              <span className="text-slate-400 text-sm">
                Toca pictogramas del vocabulario núcleo o rutinas para construir una frase...
              </span>
            ) : (
              sentence.map((token, idx) => {
                const st = FITZGERALD_STYLES[token.category] || FITZGERALD_STYLES.noun;
                return (
                  <div
                    key={`${token.id}-${idx}`}
                    className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-bold text-sm ${st.bg}`}
                  >
                    {token.imageData ? (
                      <img
                        src={token.imageData}
                        alt={token.word}
                        className="w-7 h-7 rounded-lg object-cover"
                      />
                    ) : (
                      <span className="text-xl leading-none">{token.emoji}</span>
                    )}
                    <span>{token.displayWord || token.word}</span>
                  </div>
                );
              })
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleSpeakSentence}
              disabled={sentence.length === 0}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold px-5 py-3.5 rounded-xl shadow-sm transition text-sm"
            >
              <Volume2 className="w-5 h-5" />
              Hablar
            </button>
            <button
              type="button"
              onClick={() => setSentence((prev) => prev.slice(0, -1))}
              disabled={sentence.length === 0}
              className="inline-flex items-center justify-center bg-amber-100 hover:bg-amber-200 disabled:opacity-40 text-amber-950 font-semibold p-3.5 rounded-xl border border-amber-300 transition"
              title="Borrar última palabra"
            >
              <Delete className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setSentence([])}
              disabled={sentence.length === 0}
              className="inline-flex items-center justify-center bg-rose-100 hover:bg-rose-200 disabled:opacity-40 text-rose-950 font-semibold p-3.5 rounded-xl border border-rose-300 transition"
              title="Limpiar tira"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="mt-2 grid grid-cols-2 lg:grid-cols-4 gap-2">
          {AUTONOMY_PHRASES.map((ap) => (
            <button
              key={ap.id}
              type="button"
              onClick={() => speakText(ap.speak)}
              className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border font-bold text-xs sm:text-sm shadow-sm active:scale-[0.99] transition ${ap.tone}`}
            >
              <span className="text-lg">{ap.emoji}</span>
              <span className="truncate">
                {activeProfile.uppercase ? ap.label.toUpperCase() : ap.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      <main className="max-w-7xl w-full mx-auto px-3 py-3 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3">
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-3 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wide">
                Vocabulario Núcleo Fijo
              </h2>
              <p className="text-[11px] text-slate-500">
                Coordenadas estables para planificación motora
              </p>
            </div>
            <span className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">
              20 palabras
            </span>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-4 gap-2 flex-1">
            {CORE_WORDS.map((item) => {
              const st = FITZGERALD_STYLES[item.category] || FITZGERALD_STYLES.verb;
              const isHighlighted = highlightedId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectItem(item)}
                  className={`flex flex-col items-center justify-center p-2 rounded-xl border-2 min-h-[78px] active:scale-95 transition ${st.bg} ${
                    isHighlighted ? 'ring-4 ring-teal-500 animate-pulse' : ''
                  }`}
                >
                  <span className="text-2xl leading-none mb-1">{item.emoji}</span>
                  <span className="text-xs font-extrabold text-center leading-tight">
                    {activeProfile.uppercase ? item.word.toUpperCase() : item.word}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-3 shadow-sm flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div className="flex flex-wrap gap-1.5">
              {FOLDERS.map((f) => {
                const IconComp = f.icon;
                const active = f.id === activeFolder;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveFolder(f.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                      active
                        ? 'bg-teal-700 text-white border-teal-700 shadow-sm'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    <IconComp className="w-3.5 h-3.5" />
                    {f.label}
                  </button>
                );
              })}
            </div>

            {isUnlocked && (
              <button
                type="button"
                onClick={() => setModalType('addIcon')}
                className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-sm transition"
              >
                <Plus className="w-4 h-4" />
                Agregar pictograma
              </button>
            )}
          </div>

          <div className={`grid ${gridColsClass} gap-2.5 flex-1 content-start`}>
            {folderItems.map((item) => {
              const unlocked = item.unlocked !== false;
              const st = FITZGERALD_STYLES[item.category] || FITZGERALD_STYLES.noun;
              const isHighlighted = highlightedId === item.id;
              const isRecording = recordingTargetId === item.id;

              if (!unlocked && !isUnlocked) {
                return (
                  <div
                    key={item.id}
                    aria-hidden="true"
                    className="min-h-[104px] rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 flex items-center justify-center"
                  >
                    <span className="text-[11px] text-slate-300 font-medium">Espacio motor</span>
                  </div>
                );
              }

              return (
                <div
                  key={item.id}
                  className={`relative rounded-2xl border-2 p-2.5 min-h-[104px] flex flex-col items-center justify-center transition ${
                    unlocked ? st.bg : 'bg-slate-100 border-dashed border-slate-300 opacity-65'
                  } ${isHighlighted ? 'ring-4 ring-teal-500 animate-pulse' : ''}`}
                >
                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => handleSelectItem(item)}
                    className="w-full h-full flex flex-col items-center justify-center active:scale-95 transition"
                  >
                    {item.imageData && activeProfile.consent?.photos ? (
                      <img
                        src={item.imageData}
                        alt={item.word}
                        className="w-14 h-14 rounded-xl object-cover mb-1.5 border border-white shadow-sm"
                      />
                    ) : (
                      <span className="text-3xl leading-none mb-1.5">{item.emoji}</span>
                    )}
                    <span className="text-sm font-extrabold text-center leading-tight">
                      {activeProfile.uppercase ? item.word.toUpperCase() : item.word}
                    </span>
                    {item.audioData && activeProfile.consent?.voiceRecordings && (
                      <span className="mt-1 inline-flex items-center gap-0.5 text-[10px] font-bold bg-white/80 px-1.5 py-0.5 rounded-full">
                        <Play className="w-2.5 h-2.5" /> Audio
                      </span>
                    )}
                  </button>

                  {isUnlocked && (
                    <div className="absolute top-1.5 right-1.5 flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleToggleRecord(item.id, true)}
                        className={`p-1 rounded-lg border text-[10px] ${
                          isRecording
                            ? 'bg-rose-600 text-white border-rose-700 animate-pulse'
                            : 'bg-white/90 hover:bg-white text-slate-700 border-slate-300'
                        }`}
                        title={
                          activeProfile.consent?.voiceRecordings
                            ? 'Grabar/detener voz con micrófono'
                            : 'Activa consentimiento de voz para grabar'
                        }
                      >
                        {isRecording ? <Square className="w-3 h-3" /> : <Mic className="w-3 h-3" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleItemUnlocked(item.id)}
                        className="p-1 rounded-lg bg-white/90 hover:bg-white text-slate-700 border border-slate-300"
                        title={unlocked ? 'Ocultar celda (vocabulario progresivo)' : 'Mostrar celda'}
                      >
                        {unlocked ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 px-3 py-2 text-[11px] text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>
            Entorno de demostración · Datos almacenados localmente en este navegador · Comunicador CAA &amp; Ley 21.719.
          </span>
          <button
            type="button"
            onClick={() => setModalType('demoBanner')}
            className="text-teal-700 hover:underline font-semibold"
          >
            Ver guía rápida del demo
          </button>
        </div>
      </footer>

      {modalType === 'pin' && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-teal-700" />
                <h3 className="font-extrabold text-base text-slate-900">
                  {pin ? 'Ingresar PIN Institucional' : 'Configurar PIN del Demo'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalType(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 mb-3">
              {pin
                ? 'Ingresa el PIN de 4 dígitos para acceder a perfiles, consentimiento granular y portabilidad.'
                : 'Define un PIN numérico de 4 dígitos para proteger el panel durante presentaciones o pruebas en tablet.'}
            </p>

            <form onSubmit={handlePinSubmit} className="space-y-3">
              <input
                type="password"
                inputMode="numeric"
                maxLength={4}
                value={pin ? pinInput : newPinInput}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '').slice(0, 4);
                  setPinError('');
                  if (pin) setPinInput(val);
                  else setNewPinInput(val);
                }}
                placeholder="••••"
                autoFocus
                className="w-full text-center tracking-[0.5em] text-2xl font-extrabold py-2.5 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              {pinError && (
                <p className="text-xs text-rose-600 font-semibold">{pinError}</p>
              )}
              <button
                type="submit"
                className="w-full bg-teal-700 hover:bg-teal-800 text-white font-bold py-2.5 rounded-xl text-sm transition"
              >
                {pin ? 'Desbloquear panel' : 'Guardar PIN y continuar'}
              </button>
            </form>
          </div>
        </div>
      )}

      {modalType === 'admin' && isUnlocked && (
        <div className="fixed inset-0 bg-slate-950/60 z-50 flex items-center justify-center p-3 sm:p-5">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-teal-400" />
                <div>
                  <h3 className="font-bold text-sm sm:text-base">
                    Gestión Institucional &amp; Privacidad (Ley 21.719)
                  </h3>
                  <p className="text-[11px] text-slate-300">
                    Perfil activo: {activeProfile.alias} ({activeProfile.code}) · Auto-bloqueo en {formatTimer(remainingMs)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalType(null)}
                className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1 px-4 pt-2.5 bg-slate-50 border-b border-slate-200">
              {[
                { id: 'profiles', label: 'Perfiles y Sets' },
                { id: 'consent', label: 'Consentimiento Granular' },
                { id: 'arco', label: 'Derechos ARCO+ y Demo' },
                { id: 'pin', label: 'Seguridad / PIN' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setAdminTab(t.id)}
                  className={`px-3 py-2 text-xs font-bold rounded-t-xl border-t border-x transition ${
                    adminTab === t.id
                      ? 'bg-white text-teal-800 border-slate-200 -mb-px'
                      : 'bg-transparent text-slate-600 hover:text-slate-900 border-transparent'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-4 overflow-y-auto space-y-4 flex-1 text-sm">
              {adminTab === 'profiles' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-bold text-slate-800">Perfiles de demostración</h4>
                    <button
                      type="button"
                      onClick={() => setModalType('newProfile')}
                      className="inline-flex items-center gap-1.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold px-3 py-1.5 rounded-xl"
                    >
                      <UserPlus className="w-4 h-4" />
                      Nuevo perfil seudonimizado
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {profiles.map((p) => {
                      const isSel = p.id === activeProfile.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => {
                            setActiveProfileId(p.id);
                            setSentence([]);
                            showToast(`Perfil activo cambiado a ${p.code}.`, 'info');
                          }}
                          className={`p-3 rounded-xl border-2 text-left transition ${
                            isSel
                              ? 'border-teal-700 bg-teal-50/60'
                              : 'border-slate-200 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-extrabold text-teal-800">{p.code}</span>
                            {isSel && (
                              <span className="text-[10px] font-bold bg-teal-700 text-white px-2 py-0.5 rounded-full">
                                Activo
                              </span>
                            )}
                          </div>
                          <div className="font-bold text-slate-900 mt-1">
                            {p.sharedMode ? `${p.code} (Oculto)` : p.alias}
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">{p.contextTag}</div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Sets de pictogramas prearmados */}
                  <div className="bg-teal-50/50 p-3.5 rounded-2xl border border-teal-200 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h5 className="font-bold text-xs uppercase tracking-wide text-teal-900">
                          Sets de pictogramas prearmados (plantillas editables)
                        </h5>
                        <p className="text-[11px] text-slate-600">
                          Aplica un conjunto inicial según momento o contexto y luego ajústalo libremente.
                        </p>
                      </div>
                      <span className="text-[11px] font-bold bg-teal-100 text-teal-900 px-2.5 py-0.5 rounded-full">
                        Set actual: {(PICTOGRAM_SETS[activeProfile.setId] || PICTOGRAM_SETS.integral).name}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {Object.values(PICTOGRAM_SETS).map((s) => {
                        const isCurrent = (activeProfile.setId || 'integral') === s.id;
                        return (
                          <div
                            key={s.id}
                            className={`p-2.5 rounded-xl border bg-white flex flex-col justify-between gap-2 ${
                              isCurrent ? 'border-teal-600 ring-1 ring-teal-600' : 'border-slate-200'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-extrabold text-slate-900">{s.name}</span>
                                <span className="text-[10px] font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">
                                  {s.badge}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-500 mt-1">{s.summary}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleApplySetToActive(s.id)}
                              className="w-full py-1.5 rounded-lg text-xs font-bold bg-teal-700 hover:bg-teal-800 text-white transition"
                            >
                              {isCurrent ? 'Reaplicar este set' : 'Cargar set en perfil activo'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                    <div className="space-y-3">
                      <h5 className="font-bold text-xs uppercase tracking-wide text-slate-600">
                        Ajustes de acceso y privacidad
                      </h5>

                      <label className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-800">
                        <span>Modo sala compartida (oculta alias en cabecera)</span>
                        <input
                          type="checkbox"
                          checked={!!activeProfile.sharedMode}
                          onChange={(e) => updateActiveProfile({ sharedMode: e.target.checked })}
                          className="w-4 h-4 accent-teal-700"
                        />
                      </label>

                      <label className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-800">
                        <span>Texto en MAYÚSCULAS</span>
                        <input
                          type="checkbox"
                          checked={!!activeProfile.uppercase}
                          onChange={(e) => updateActiveProfile({ uppercase: e.target.checked })}
                          className="w-4 h-4 accent-teal-700"
                        />
                      </label>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Columnas de cuadrícula periférica
                        </label>
                        <div className="flex gap-2">
                          {[2, 3, 4].map((cols) => (
                            <button
                              key={cols}
                              type="button"
                              onClick={() => updateActiveProfile({ gridCols: cols })}
                              className={`flex-1 py-1.5 rounded-xl text-xs font-bold border ${
                                activeProfile.gridCols === cols
                                  ? 'bg-teal-700 text-white border-teal-700'
                                  : 'bg-white text-slate-700 border-slate-300'
                              }`}
                            >
                              {cols} cols
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h5 className="font-bold text-xs uppercase tracking-wide text-slate-600">
                        Voz del dispositivo y acuerdos funcionales
                      </h5>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Voz instalada (priorizando español)
                        </label>
                        <select
                          value={selectedVoiceURI}
                          onChange={(e) => setSelectedVoiceURI(e.target.value)}
                          className="w-full text-xs border border-slate-300 rounded-xl px-2.5 py-2 bg-white"
                        >
                          {voices.length === 0 ? (
                            <option value="">Voz predeterminada del navegador (es-CL)</option>
                          ) : (
                            voices.map((v) => (
                              <option key={v.voiceURI} value={v.voiceURI}>
                                {v.name} ({v.lang})
                              </option>
                            ))
                          )}
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600">
                            Velocidad: {activeProfile.voiceRate}
                          </label>
                          <input
                            type="range"
                            min="0.7"
                            max="1.3"
                            step="0.05"
                            value={activeProfile.voiceRate}
                            onChange={(e) =>
                              updateActiveProfile({ voiceRate: parseFloat(e.target.value) })
                            }
                            className="w-full accent-teal-700"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-600">
                            Tono: {activeProfile.voicePitch}
                          </label>
                          <input
                            type="range"
                            min="0.8"
                            max="1.4"
                            step="0.05"
                            value={activeProfile.voicePitch}
                            onChange={(e) =>
                              updateActiveProfile({ voicePitch: parseFloat(e.target.value) })
                            }
                            className="w-full accent-teal-700"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                          Acuerdos funcionales (sin RUT ni diagnósticos)
                        </label>
                        <textarea
                          rows={2}
                          value={activeProfile.functionalNotes || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            const warn = detectSensitiveData(val);
                            if (warn) {
                              showToast(warn, 'warn');
                              return;
                            }
                            updateActiveProfile({ functionalNotes: val });
                          }}
                          className="w-full text-xs border border-slate-300 rounded-xl p-2 bg-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {adminTab === 'consent' && (
                <div className="space-y-3">
                  <div className="bg-teal-50 border border-teal-200 rounded-xl p-3 text-xs text-teal-950">
                    <strong>Consentimiento Informado Granular (Ley 21.719):</strong> Cada autorización es independiente. Revocar fotos o grabaciones purga de inmediato esos datos del perfil activo.
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Identificador de apoderado / representante legal (demo)
                      </label>
                      <input
                        type="text"
                        value={activeProfile.consent?.guardianName || ''}
                        onChange={(e) =>
                          updateActiveProfile((prev) => ({
                            ...prev,
                            consent: {
                              ...prev.consent,
                              guardianName: e.target.value,
                              updatedAt: new Date().toISOString(),
                            },
                          }))
                        }
                        className="w-full text-xs border border-slate-300 rounded-xl px-3 py-2 bg-white"
                      />
                    </div>

                    {[
                      {
                        key: 'coreProfile',
                        title: '1. Perfil funcional de comunicación CAA',
                        desc: 'Autoriza mantener el tablero, preferencias visuales y acuerdos cotidianos.',
                        locked: true,
                      },
                      {
                        key: 'photos',
                        title: '2. Fotografías reales del entorno',
                        desc: 'Habilita subir fotos propias. Si se desactiva, se borran las fotos del perfil.',
                      },
                      {
                        key: 'voiceRecordings',
                        title: '3. Grabaciones de voz con micrófono',
                        desc: 'Habilita grabar audios locales. Si se desactiva, se eliminan los clips grabados.',
                      },
                      {
                        key: 'cloudSync',
                        title: '4. Sincronización externa / respaldo institucional',
                        desc: 'Indica si existe autorización para sincronizar fuera de la tablet.',
                      },
                    ].map((item) => {
                      const checked = !!activeProfile.consent?.[item.key];
                      return (
                        <label
                          key={item.key}
                          className="flex items-start justify-between gap-3 p-2.5 bg-white rounded-xl border border-slate-200 cursor-pointer"
                        >
                          <div>
                            <div className="text-xs font-bold text-slate-900">{item.title}</div>
                            <div className="text-[11px] text-slate-500">{item.desc}</div>
                          </div>
                          <input
                            type="checkbox"
                            checked={checked}
                            disabled={item.locked}
                            onChange={() => handleToggleConsent(item.key)}
                            className="w-4 h-4 mt-0.5 accent-teal-700"
                          />
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              {adminTab === 'arco' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="border border-slate-200 rounded-2xl p-3.5 bg-slate-50 space-y-2">
                      <div className="flex items-center gap-2 font-bold text-slate-900 text-xs">
                        <Download className="w-4 h-4 text-teal-700" />
                        Derecho de Portabilidad (.JSON)
                      </div>
                      <p className="text-xs text-slate-600">
                        Descarga el perfil actual ({activeProfile.code}) en formato JSON estructurado para traslado o respaldo.
                      </p>
                      <button
                        type="button"
                        onClick={handleExportProfile}
                        className="w-full bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold py-2 rounded-xl"
                      >
                        Exportar perfil {activeProfile.code}
                      </button>
                    </div>

                    <div className="border border-slate-200 rounded-2xl p-3.5 bg-slate-50 space-y-2">
                      <div className="flex items-center gap-2 font-bold text-slate-900 text-xs">
                        <Upload className="w-4 h-4 text-indigo-700" />
                        Importar Perfil (.JSON)
                      </div>
                      <p className="text-xs text-slate-600">
                        Carga un paquete JSON exportado previamente en este navegador para pruebas o continuidad.
                      </p>
                      <input
                        ref={importInputRef}
                        type="file"
                        accept="application/json"
                        onChange={handleImportProfile}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => importInputRef.current?.click()}
                        className="w-full bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold py-2 rounded-xl"
                      >
                        Seleccionar archivo .JSON
                      </button>
                    </div>
                  </div>

                  <div className="border border-rose-200 bg-rose-50/70 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="font-bold text-rose-950 text-xs">
                        Supresión Definitiva en Cascada (Cancelación)
                      </div>
                      <p className="text-xs text-rose-800">
                        Elimina el perfil {activeProfile.code}, sus ajustes y pictogramas personalizados de este navegador.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleDeleteProfile}
                      className="shrink-0 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-4 py-2 rounded-xl"
                    >
                      Eliminar perfil {activeProfile.code}
                    </button>
                  </div>

                  <div className="border border-slate-200 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="font-bold text-slate-900 text-xs">
                        Restablecer entorno de demostración
                      </div>
                      <p className="text-xs text-slate-600">
                        Vuelve a cargar los perfiles de ejemplo partiendo con el set elegido.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <select
                        value={demoResetSetId}
                        onChange={(e) => setDemoResetSetId(e.target.value)}
                        className="text-xs border border-slate-300 rounded-xl px-2.5 py-2 bg-white font-semibold"
                      >
                        {Object.values(PICTOGRAM_SETS).map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => handleResetDemo(demoResetSetId)}
                        className="inline-flex items-center gap-1.5 bg-slate-200 hover:bg-slate-300 text-slate-900 text-xs font-bold px-3.5 py-2 rounded-xl"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Restablecer demo
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {adminTab === 'pin' && (
                <div className="space-y-3 max-w-md">
                  <h4 className="font-bold text-slate-800">Cambiar PIN Institucional (4 dígitos)</h4>
                  <p className="text-xs text-slate-600">
                    El panel se bloquea automáticamente tras 2 minutos sin interacción.
                  </p>
                  <div className="flex gap-2">
                    <input
                      type="password"
                      inputMode="numeric"
                      maxLength={4}
                      value={newPinInput}
                      onChange={(e) => setNewPinInput(e.target.value.replace(/\D/g, '').slice(0, 4))}
                      placeholder="Nuevo PIN (4 dígitos)"
                      className="flex-1 text-sm border border-slate-300 rounded-xl px-3 py-2"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (!/^\d{4}$/.test(newPinInput)) {
                          showToast('El PIN debe tener exactamente 4 números.', 'warn');
                          return;
                        }
                        setPin(newPinInput);
                        try {
                          localStorage.setItem(PIN_STORAGE_KEY, newPinInput);
                        } catch {
                          // ignore
                        }
                        setNewPinInput('');
                        showToast('PIN actualizado correctamente.', 'success');
                      }}
                      className="bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold px-4 py-2 rounded-xl"
                    >
                      Actualizar PIN
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {modalType === 'addIcon' && isUnlocked && (
        <div className="fixed inset-0 bg-slate-950/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-extrabold text-base text-slate-900">
                Nuevo pictograma en {FOLDERS.find((f) => f.id === activeFolder)?.label}
              </h3>
              <button
                type="button"
                onClick={() => setModalType(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCustomIcon} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Palabra o etiqueta visible</label>
                <input
                  type="text"
                  required
                  value={newWord}
                  onChange={(e) => setNewWord(e.target.value)}
                  placeholder="Ej. Columpio, Pintura, Agua..."
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Frase al hablar (opcional)</label>
                <input
                  type="text"
                  value={newSpeakText}
                  onChange={(e) => setNewSpeakText(e.target.value)}
                  placeholder="Ej. Quiero ir al columpio"
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Categoría Fitzgerald</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-2.5 py-2 bg-white"
                  >
                    {Object.entries(FITZGERALD_STYLES).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Ícono / Emoji</label>
                  <input
                    type="text"
                    value={newEmoji}
                    onChange={(e) => setNewEmoji(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-base text-center"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold text-slate-700">Fotografía real (opcional)</label>
                  <span className="text-[11px] text-slate-500">
                    {activeProfile.consent?.photos ? 'Autorizado' : 'Bloqueado por consentimiento'}
                  </span>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  disabled={!activeProfile.consent?.photos}
                  onChange={handlePhotoUpload}
                  className="block w-full text-xs text-slate-600 file:mr-2 file:py-1.5 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-teal-50 file:text-teal-800 disabled:opacity-50"
                />
                {newImageData && (
                  <img
                    src={newImageData}
                    alt="Vista previa"
                    className="mt-2 w-16 h-16 rounded-xl object-cover border border-slate-200"
                  />
                )}
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalType(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 font-bold text-slate-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 font-bold text-white"
                >
                  <Check className="w-4 h-4" />
                  Guardar pictograma
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modalType === 'newProfile' && isUnlocked && (
        <div className="fixed inset-0 bg-slate-950/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-extrabold text-base text-slate-900">
                Crear perfil seudonimizado de demo
              </h3>
              <button
                type="button"
                onClick={() => setModalType('admin')}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProfile} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Alias o nombre de pila (sin RUT ni apellidos reales)
                </label>
                <input
                  type="text"
                  required
                  value={newAlias}
                  onChange={(e) => {
                    setNewAlias(e.target.value);
                    setProfileWarning('');
                  }}
                  placeholder="Ej. Estudiante Demo B · 2° Básico"
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Contexto</label>
                <input
                  type="text"
                  value={newContextTag}
                  onChange={(e) => setNewContextTag(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Set de pictogramas inicial</label>
                <select
                  value={newSetId}
                  onChange={(e) => {
                    const nextId = e.target.value;
                    setNewSetId(nextId);
                    if (PICTOGRAM_SETS[nextId]) {
                      setNewGridCols(PICTOGRAM_SETS[nextId].gridCols);
                    }
                  }}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 bg-white"
                >
                  {Object.values(PICTOGRAM_SETS).map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Columnas iniciales</label>
                <select
                  value={newGridCols}
                  onChange={(e) => setNewGridCols(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 bg-white"
                >
                  <option value={2}>2 columnas (acceso ampliado)</option>
                  <option value={3}>3 columnas (estándar)</option>
                  <option value={4}>4 columnas (mayor densidad)</option>
                </select>
              </div>

              {profileWarning && (
                <p className="text-xs font-semibold text-rose-600">{profileWarning}</p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalType('admin')}
                  className="px-4 py-2 rounded-xl bg-slate-100 font-bold text-slate-700"
                >
                  Volver
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 font-bold text-white"
                >
                  Crear perfil
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modalType === 'demoBanner' && (
        <div className="fixed inset-0 bg-slate-950/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-5 shadow-xl border border-slate-200 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-teal-700" />
                <h3 className="font-extrabold text-base text-slate-900">
                  Guía rápida para presentar este demo
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalType(null)}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ol className="list-decimal pl-4 space-y-1.5 text-slate-700">
              <li>
                <strong>Frase y autonomía:</strong> Muestra la tira superior con voz en español y los 4 botones directos de regulación (<em>Necesito una pausa</em>, <em>No quiero eso</em>, <em>Ayúdame por favor</em>, <em>Quiero elegir</em>).
              </li>
              <li>
                <strong>Sets y rutinas:</strong> Cambia entre sets prearmados (<em>Set Integral</em>, <em>Set Inicial y Regulación</em>, <em>Set Escolar / Sala PIE</em>, <em>Set Hogar y Rutinas Diarias</em>) y personaliza tarjetas.
              </li>
              <li>
                <strong>Modelado sin exigencia:</strong> Usa el buscador superior para ubicar y resaltar una palabra en segundos.
              </li>
              <li>
                <strong>Modo Equipo / PIN (Ley 21.719):</strong> Configura un PIN de 4 dígitos para mostrar perfiles seudonimizados, consentimiento granular, portabilidad JSON y borrado en cascada.
              </li>
            </ol>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setModalType(null)}
                className="bg-teal-700 hover:bg-teal-800 text-white font-bold px-4 py-2 rounded-xl"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
