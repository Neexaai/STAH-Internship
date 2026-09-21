import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  const isLoggedIn = ref(false)
  const role = ref('employee')
  const employee = ref({
    name: 'Ahmed Benali',
    id: 'EMP-001245',
    department: 'Operations',
    division: 'South Division',
    recruitmentDate: '2014-03-12',
    yearsOfService: 11
  })

  const theme = ref('light')
  const lang = ref('ar')

  const filter = ref('all')
  const adminSearch = ref('')
  const drawTripId = ref(null)
  const toasts = ref([])
  const modalContent = ref(null)
  const modalOpen = ref(false)
  const modalSize = ref('')

  // chanceParameter = admin config per trip (backend uses this to calculate individual factors)
  // chanceFactor = per employee, how many tickets they get (1-4 usually, rarely 5-7)
  

    const trips = ref([
  { 
    id: 1, name: 'Sahara Discovery', destination: 'Djanet, Algeria', type: 'national', 
    date: '2025-09-15', deadline: '2025-08-20', places: 10, registered: 48, status: 'open',
    chanceParameter: 5, exclusionPeriodYears: 5,
    image: new URL('@/assets/images/trips/sahara.jpg', import.meta.url).href,
    description: 'A 5-day journey through the Tassili n\'Ajjer plateau, exploring ancient rock art, dunes and oasis villages.' 
  },
  { 
    id: 2, name: 'Constantine Heritage', destination: 'Constantine, Algeria', type: 'national', 
    date: '2025-10-05', deadline: '2025-09-10', places: 8, registered: 52, status: 'closed',
    chanceParameter: 4, exclusionPeriodYears: 5,
    image: new URL('@/assets/images/trips/constantine.jpg', import.meta.url).href,
    description: 'Visit the City of Bridges, the Emir Abdelkader Mosque and the famous suspension bridges.' 
  },
  { 
    id: 3, name: 'Istanbul Cultural', destination: 'Istanbul, Türkiye', type: 'international', 
    date: '2025-11-12', deadline: '2025-10-01', places: 6, registered: 38, status: 'open',
    chanceParameter: 6, exclusionPeriodYears: 5,
    image: new URL('@/assets/images/trips/istanbul.jpg', import.meta.url).href,
    description: 'A 6-day cultural trip featuring the Blue Mosque, Hagia Sophia, Topkapi Palace and the Bosphorus.' 
  },
  { 
    id: 4, name: 'Andalusia Tour', destination: 'Granada & Cordoba, Spain', type: 'international', 
    date: '2025-12-03', deadline: '2025-10-25', places: 5, registered: 31, status: 'open',
    chanceParameter: 7, exclusionPeriodYears: 5,
    image: new URL('@/assets/images/trips/andalusia.jpg', import.meta.url).href,
    description: 'Explore the Alhambra, the Mezquita and the historic quarters of Andalusia.' 
  },
  { 
    id: 5, name: 'Umrah Al-Rajabiya', destination: 'Makkah & Madinah, KSA', type: 'religious', 
    date: '2026-02-10', deadline: '2025-12-15', places: 15, registered: 67, status: 'open',
    chanceParameter: 5, exclusionPeriodYears: 5,
    image: new URL('@/assets/images/trips/umrah.jpg', import.meta.url).href,
    description: 'A 12-day Umrah package with guided rituals, hotel accommodation near the Haramain.' 
  },
  { 
    id: 6, name: 'Hajj 1447', destination: 'Makkah, KSA', type: 'religious', 
    date: '2026-05-25', deadline: '2026-01-30', places: 4, registered: 45, status: 'closed',
    chanceParameter: 3, exclusionPeriodYears: 5,
    image: new URL('@/assets/images/trips/hajj.jpg', import.meta.url).href,
    description: 'Official Hajj pilgrimage package for eligible employees.' 
  }
])



  // Each registration has its own chanceFactor (individual ticket count)
  const registrations = ref([
    // Sahara Discovery (Trip 1) - 48 registrations
    { id: 1, empId: 'EMP-001245', empName: 'Ahmed Benali', tripId: 1, date: '2025-07-18', status: 'submitted', chanceFactor: 2 },
    { id: 2, empId: 'EMP-003421', empName: 'Karim Hadj', tripId: 1, date: '2025-07-19', status: 'submitted', chanceFactor: 1 },
    { id: 3, empId: 'EMP-004502', empName: 'Yacine Mansouri', tripId: 1, date: '2025-07-21', status: 'submitted', chanceFactor: 3 },
    { id: 4, empId: 'EMP-005678', empName: 'Mohamed Cherif', tripId: 1, date: '2025-07-22', status: 'submitted', chanceFactor: 1 },
    { id: 5, empId: 'EMP-006789', empName: 'Amina Bouzid', tripId: 1, date: '2025-07-23', status: 'submitted', chanceFactor: 2 },
    { id: 6, empId: 'EMP-007890', empName: 'Rachid Touati', tripId: 1, date: '2025-07-24', status: 'submitted', chanceFactor: 1 },
    { id: 7, empId: 'EMP-008901', empName: 'Fatima Zahra', tripId: 1, date: '2025-07-25', status: 'submitted', chanceFactor: 4 },
    { id: 8, empId: 'EMP-009012', empName: 'Omar Khelifi', tripId: 1, date: '2025-07-26', status: 'submitted', chanceFactor: 1 },
    { id: 9, empId: 'EMP-010123', empName: 'Nadia Benmoussa', tripId: 1, date: '2025-07-27', status: 'submitted', chanceFactor: 2 },
    { id: 10, empId: 'EMP-011234', empName: 'Said Amara', tripId: 1, date: '2025-07-28', status: 'submitted', chanceFactor: 1 },
    { id: 11, empId: 'EMP-012345', empName: 'Leila Hamdi', tripId: 1, date: '2025-07-29', status: 'submitted', chanceFactor: 3 },
    { id: 12, empId: 'EMP-013456', empName: 'Kamel Boudjemaa', tripId: 1, date: '2025-07-30', status: 'submitted', chanceFactor: 1 },
    { id: 13, empId: 'EMP-014567', empName: 'Samira Khelil', tripId: 1, date: '2025-07-31', status: 'submitted', chanceFactor: 2 },
    { id: 14, empId: 'EMP-015678', empName: 'Youcef Belaid', tripId: 1, date: '2025-08-01', status: 'submitted', chanceFactor: 1 },
    { id: 15, empId: 'EMP-016789', empName: 'Houda Zerrouki', tripId: 1, date: '2025-08-02', status: 'submitted', chanceFactor: 5 },
    { id: 16, empId: 'EMP-017890', empName: 'Mourad Tlili', tripId: 1, date: '2025-08-03', status: 'submitted', chanceFactor: 1 },
    { id: 17, empId: 'EMP-018901', empName: 'Aicha Meddah', tripId: 1, date: '2025-08-04', status: 'submitted', chanceFactor: 2 },
    { id: 18, empId: 'EMP-019012', empName: 'Bilal Gharbi', tripId: 1, date: '2025-08-05', status: 'submitted', chanceFactor: 1 },
    { id: 19, empId: 'EMP-020123', empName: 'Soraya Benali', tripId: 1, date: '2025-08-06', status: 'submitted', chanceFactor: 3 },
    { id: 20, empId: 'EMP-021234', empName: 'Adel Hamidi', tripId: 1, date: '2025-08-07', status: 'submitted', chanceFactor: 1 },
    { id: 21, empId: 'EMP-022345', empName: 'Rym Boukhari', tripId: 1, date: '2025-08-08', status: 'submitted', chanceFactor: 2 },
    { id: 22, empId: 'EMP-023456', empName: 'Tarek Messaoudi', tripId: 1, date: '2025-08-09', status: 'submitted', chanceFactor: 1 },
    { id: 23, empId: 'EMP-024567', empName: 'Imane Djelloul', tripId: 1, date: '2025-08-10', status: 'submitted', chanceFactor: 1 },
    { id: 24, empId: 'EMP-025678', empName: 'Walid Chergui', tripId: 1, date: '2025-08-11', status: 'submitted', chanceFactor: 4 },
    { id: 25, empId: 'EMP-026789', empName: 'Dalia Bencherif', tripId: 1, date: '2025-08-12', status: 'submitted', chanceFactor: 1 },
    { id: 26, empId: 'EMP-027890', empName: 'Nabil Oussedik', tripId: 1, date: '2025-08-13', status: 'submitted', chanceFactor: 2 },
    { id: 27, empId: 'EMP-028901', empName: 'Yasmine Kaddour', tripId: 1, date: '2025-08-14', status: 'submitted', chanceFactor: 1 },
    { id: 28, empId: 'EMP-029012', empName: 'Faycal Rahmani', tripId: 1, date: '2025-08-15', status: 'submitted', chanceFactor: 3 },
    { id: 29, empId: 'EMP-030123', empName: 'Salima Boudiaf', tripId: 1, date: '2025-08-16', status: 'submitted', chanceFactor: 1 },
    { id: 30, empId: 'EMP-031234', empName: 'Hamza Zerhouni', tripId: 1, date: '2025-08-17', status: 'submitted', chanceFactor: 2 },
    { id: 31, empId: 'EMP-032345', empName: 'Amel Benhaddou', tripId: 1, date: '2025-08-18', status: 'submitted', chanceFactor: 1 },
    { id: 32, empId: 'EMP-033456', empName: 'Redouane Mekki', tripId: 1, date: '2025-08-19', status: 'submitted', chanceFactor: 1 },
    { id: 33, empId: 'EMP-034567', empName: 'Kheira Bouzidi', tripId: 1, date: '2025-08-20', status: 'submitted', chanceFactor: 6 },
    { id: 34, empId: 'EMP-035678', empName: 'Ilyas Benamar', tripId: 1, date: '2025-08-21', status: 'submitted', chanceFactor: 2 },
    { id: 35, empId: 'EMP-036789', empName: 'Nesrine Hadjadj', tripId: 1, date: '2025-08-22', status: 'submitted', chanceFactor: 1 },
    { id: 36, empId: 'EMP-037890', empName: 'Karim Benmoussa', tripId: 1, date: '2025-08-23', status: 'submitted', chanceFactor: 3 },
    { id: 37, empId: 'EMP-038901', empName: 'Leila Hamdi', tripId: 1, date: '2025-08-24', status: 'submitted', chanceFactor: 1 },
    { id: 38, empId: 'EMP-039012', empName: 'Kamel Boudjemaa', tripId: 1, date: '2025-08-25', status: 'submitted', chanceFactor: 2 },
    { id: 39, empId: 'EMP-040123', empName: 'Samira Khelil', tripId: 1, date: '2025-08-26', status: 'submitted', chanceFactor: 1 },
    { id: 40, empId: 'EMP-041234', empName: 'Youcef Belaid', tripId: 1, date: '2025-08-27', status: 'submitted', chanceFactor: 1 },
    { id: 41, empId: 'EMP-042345', empName: 'Houda Zerrouki', tripId: 1, date: '2025-08-28', status: 'submitted', chanceFactor: 4 },
    { id: 42, empId: 'EMP-043456', empName: 'Mourad Tlili', tripId: 1, date: '2025-08-29', status: 'submitted', chanceFactor: 1 },
    { id: 43, empId: 'EMP-044567', empName: 'Aicha Meddah', tripId: 1, date: '2025-08-30', status: 'submitted', chanceFactor: 2 },
    { id: 44, empId: 'EMP-045678', empName: 'Bilal Gharbi', tripId: 1, date: '2025-08-31', status: 'submitted', chanceFactor: 1 },
    { id: 45, empId: 'EMP-046789', empName: 'Soraya Benali', tripId: 1, date: '2025-09-01', status: 'submitted', chanceFactor: 3 },
    { id: 46, empId: 'EMP-047890', empName: 'Adel Hamidi', tripId: 1, date: '2025-09-02', status: 'submitted', chanceFactor: 1 },
    { id: 47, empId: 'EMP-048901', empName: 'Rym Boukhari', tripId: 1, date: '2025-09-03', status: 'submitted', chanceFactor: 2 },
    { id: 48, empId: 'EMP-049012', empName: 'Tarek Messaoudi', tripId: 1, date: '2025-09-04', status: 'submitted', chanceFactor: 1 },

    // Constantine Heritage (Trip 2) - 52 registrations, closed
    { id: 49, empId: 'EMP-005512', empName: 'Rachid Amrani', tripId: 2, date: '2025-07-15', status: 'submitted', chanceFactor: 3 },
    { id: 50, empId: 'EMP-006633', empName: 'Samira Khaled', tripId: 2, date: '2025-07-16', status: 'submitted', chanceFactor: 2 },
    { id: 51, empId: 'EMP-007744', empName: 'Mustapha Belkacem', tripId: 2, date: '2025-07-17', status: 'submitted', chanceFactor: 1 },
    { id: 52, empId: 'EMP-008855', empName: 'Aicha Meddah', tripId: 2, date: '2025-07-18', status: 'submitted', chanceFactor: 4 },
    { id: 53, empId: 'EMP-009966', empName: 'Bilal Gharbi', tripId: 2, date: '2025-07-19', status: 'submitted', chanceFactor: 1 },
    { id: 54, empId: 'EMP-010077', empName: 'Soraya Benali', tripId: 2, date: '2025-07-20', status: 'submitted', chanceFactor: 2 },
    { id: 55, empId: 'EMP-011188', empName: 'Adel Hamidi', tripId: 2, date: '2025-07-21', status: 'submitted', chanceFactor: 1 },
    { id: 56, empId: 'EMP-012299', empName: 'Rym Boukhari', tripId: 2, date: '2025-07-22', status: 'submitted', chanceFactor: 3 },
    { id: 57, empId: 'EMP-013400', empName: 'Tarek Messaoudi', tripId: 2, date: '2025-07-23', status: 'submitted', chanceFactor: 1 },
    { id: 58, empId: 'EMP-014511', empName: 'Imane Djelloul', tripId: 2, date: '2025-07-24', status: 'submitted', chanceFactor: 2 },
    { id: 59, empId: 'EMP-015622', empName: 'Walid Chergui', tripId: 2, date: '2025-07-25', status: 'submitted', chanceFactor: 1 },
    { id: 60, empId: 'EMP-016733', empName: 'Dalia Bencherif', tripId: 2, date: '2025-07-26', status: 'submitted', chanceFactor: 5 },
    { id: 61, empId: 'EMP-017844', empName: 'Nabil Oussedik', tripId: 2, date: '2025-07-27', status: 'submitted', chanceFactor: 1 },
    { id: 62, empId: 'EMP-018955', empName: 'Yasmine Kaddour', tripId: 2, date: '2025-07-28', status: 'submitted', chanceFactor: 2 },
    { id: 63, empId: 'EMP-019066', empName: 'Faycal Rahmani', tripId: 2, date: '2025-07-29', status: 'submitted', chanceFactor: 1 },
    { id: 64, empId: 'EMP-020177', empName: 'Salima Boudiaf', tripId: 2, date: '2025-07-30', status: 'submitted', chanceFactor: 3 },
    { id: 65, empId: 'EMP-021288', empName: 'Hamza Zerhouni', tripId: 2, date: '2025-07-31', status: 'submitted', chanceFactor: 1 },
    { id: 66, empId: 'EMP-022399', empName: 'Amel Benhaddou', tripId: 2, date: '2025-08-01', status: 'submitted', chanceFactor: 2 },
    { id: 67, empId: 'EMP-023500', empName: 'Redouane Mekki', tripId: 2, date: '2025-08-02', status: 'submitted', chanceFactor: 1 },
    { id: 68, empId: 'EMP-024611', empName: 'Kheira Bouzidi', tripId: 2, date: '2025-08-03', status: 'submitted', chanceFactor: 4 },
    { id: 69, empId: 'EMP-025722', empName: 'Ilyas Benamar', tripId: 2, date: '2025-08-04', status: 'submitted', chanceFactor: 1 },
    { id: 70, empId: 'EMP-026833', empName: 'Nesrine Hadjadj', tripId: 2, date: '2025-08-05', status: 'submitted', chanceFactor: 2 },
    { id: 71, empId: 'EMP-027944', empName: 'Karim Benmoussa', tripId: 2, date: '2025-08-06', status: 'submitted', chanceFactor: 1 },
    { id: 72, empId: 'EMP-028055', empName: 'Leila Hamdi', tripId: 2, date: '2025-08-07', status: 'submitted', chanceFactor: 3 },
    { id: 73, empId: 'EMP-029166', empName: 'Kamel Boudjemaa', tripId: 2, date: '2025-08-08', status: 'submitted', chanceFactor: 1 },
    { id: 74, empId: 'EMP-030277', empName: 'Samira Khelil', tripId: 2, date: '2025-08-09', status: 'submitted', chanceFactor: 2 },
    { id: 75, empId: 'EMP-031388', empName: 'Youcef Belaid', tripId: 2, date: '2025-08-10', status: 'submitted', chanceFactor: 1 },
    { id: 76, empId: 'EMP-032499', empName: 'Houda Zerrouki', tripId: 2, date: '2025-08-11', status: 'submitted', chanceFactor: 1 },
    { id: 77, empId: 'EMP-033600', empName: 'Mourad Tlili', tripId: 2, date: '2025-08-12', status: 'submitted', chanceFactor: 7 },
    { id: 78, empId: 'EMP-034711', empName: 'Aicha Meddah', tripId: 2, date: '2025-08-13', status: 'submitted', chanceFactor: 2 },
    { id: 79, empId: 'EMP-035822', empName: 'Bilal Gharbi', tripId: 2, date: '2025-08-14', status: 'submitted', chanceFactor: 1 },
    { id: 80, empId: 'EMP-036933', empName: 'Soraya Benali', tripId: 2, date: '2025-08-15', status: 'submitted', chanceFactor: 3 },
    { id: 81, empId: 'EMP-037044', empName: 'Adel Hamidi', tripId: 2, date: '2025-08-16', status: 'submitted', chanceFactor: 1 },
    { id: 82, empId: 'EMP-038155', empName: 'Rym Boukhari', tripId: 2, date: '2025-08-17', status: 'submitted', chanceFactor: 2 },
    { id: 83, empId: 'EMP-039266', empName: 'Tarek Messaoudi', tripId: 2, date: '2025-08-18', status: 'submitted', chanceFactor: 1 },
    { id: 84, empId: 'EMP-040377', empName: 'Imane Djelloul', tripId: 2, date: '2025-08-19', status: 'submitted', chanceFactor: 4 },
    { id: 85, empId: 'EMP-041488', empName: 'Walid Chergui', tripId: 2, date: '2025-08-20', status: 'submitted', chanceFactor: 1 },
    { id: 86, empId: 'EMP-042599', empName: 'Dalia Bencherif', tripId: 2, date: '2025-08-21', status: 'submitted', chanceFactor: 2 },
    { id: 87, empId: 'EMP-043700', empName: 'Nabil Oussedik', tripId: 2, date: '2025-08-22', status: 'submitted', chanceFactor: 1 },
    { id: 88, empId: 'EMP-044811', empName: 'Yasmine Kaddour', tripId: 2, date: '2025-08-23', status: 'submitted', chanceFactor: 3 },
    { id: 89, empId: 'EMP-045922', empName: 'Faycal Rahmani', tripId: 2, date: '2025-08-24', status: 'submitted', chanceFactor: 1 },
    { id: 90, empId: 'EMP-046033', empName: 'Salima Boudiaf', tripId: 2, date: '2025-08-25', status: 'submitted', chanceFactor: 2 },
    { id: 91, empId: 'EMP-047144', empName: 'Hamza Zerhouni', tripId: 2, date: '2025-08-26', status: 'submitted', chanceFactor: 1 },
    { id: 92, empId: 'EMP-048255', empName: 'Amel Benhaddou', tripId: 2, date: '2025-08-27', status: 'submitted', chanceFactor: 1 },
    { id: 93, empId: 'EMP-049366', empName: 'Redouane Mekki', tripId: 2, date: '2025-08-28', status: 'submitted', chanceFactor: 5 },
    { id: 94, empId: 'EMP-050477', empName: 'Kheira Bouzidi', tripId: 2, date: '2025-08-29', status: 'submitted', chanceFactor: 2 },
    { id: 95, empId: 'EMP-051588', empName: 'Ilyas Benamar', tripId: 2, date: '2025-08-30', status: 'submitted', chanceFactor: 1 },
    { id: 96, empId: 'EMP-052699', empName: 'Nesrine Hadjadj', tripId: 2, date: '2025-08-31', status: 'submitted', chanceFactor: 3 },
    { id: 97, empId: 'EMP-053800', empName: 'Karim Benmoussa', tripId: 2, date: '2025-09-01', status: 'submitted', chanceFactor: 1 },
    { id: 98, empId: 'EMP-054911', empName: 'Leila Hamdi', tripId: 2, date: '2025-09-02', status: 'submitted', chanceFactor: 2 },
    { id: 99, empId: 'EMP-055022', empName: 'Kamel Boudjemaa', tripId: 2, date: '2025-09-03', status: 'submitted', chanceFactor: 1 },
    { id: 100, empId: 'EMP-056133', empName: 'Samira Khelil', tripId: 2, date: '2025-09-04', status: 'submitted', chanceFactor: 4 },

    // Istanbul Cultural (Trip 3) - 38 registrations
    { id: 101, empId: 'EMP-002110', empName: 'Fatima Zohra', tripId: 3, date: '2025-07-20', status: 'submitted', chanceFactor: 2 },
    { id: 102, empId: 'EMP-002998', empName: 'Omar Belkacem', tripId: 3, date: '2025-07-23', status: 'submitted', chanceFactor: 1 },
    { id: 103, empId: 'EMP-057244', empName: 'Hamza Zerhouni', tripId: 3, date: '2025-07-25', status: 'submitted', chanceFactor: 3 },
    { id: 104, empId: 'EMP-058355', empName: 'Amel Benhaddou', tripId: 3, date: '2025-07-26', status: 'submitted', chanceFactor: 1 },
    { id: 105, empId: 'EMP-059466', empName: 'Redouane Mekki', tripId: 3, date: '2025-07-27', status: 'submitted', chanceFactor: 2 },
    { id: 106, empId: 'EMP-060577', empName: 'Kheira Bouzidi', tripId: 3, date: '2025-07-28', status: 'submitted', chanceFactor: 1 },
    { id: 107, empId: 'EMP-061688', empName: 'Ilyas Benamar', tripId: 3, date: '2025-07-29', status: 'submitted', chanceFactor: 4 },
    { id: 108, empId: 'EMP-062799', empName: 'Nesrine Hadjadj', tripId: 3, date: '2025-07-30', status: 'submitted', chanceFactor: 1 },
    { id: 109, empId: 'EMP-063900', empName: 'Karim Benmoussa', tripId: 3, date: '2025-07-31', status: 'submitted', chanceFactor: 2 },
    { id: 110, empId: 'EMP-064011', empName: 'Leila Hamdi', tripId: 3, date: '2025-08-01', status: 'submitted', chanceFactor: 1 },
    { id: 111, empId: 'EMP-065122', empName: 'Kamel Boudjemaa', tripId: 3, date: '2025-08-02', status: 'submitted', chanceFactor: 3 },
    { id: 112, empId: 'EMP-066233', empName: 'Samira Khelil', tripId: 3, date: '2025-08-03', status: 'submitted', chanceFactor: 1 },
    { id: 113, empId: 'EMP-067344', empName: 'Youcef Belaid', tripId: 3, date: '2025-08-04', status: 'submitted', chanceFactor: 2 },
    { id: 114, empId: 'EMP-068455', empName: 'Houda Zerrouki', tripId: 3, date: '2025-08-05', status: 'submitted', chanceFactor: 1 },
    { id: 115, empId: 'EMP-069566', empName: 'Mourad Tlili', tripId: 3, date: '2025-08-06', status: 'submitted', chanceFactor: 5 },
    { id: 116, empId: 'EMP-070677', empName: 'Aicha Meddah', tripId: 3, date: '2025-08-07', status: 'submitted', chanceFactor: 1 },
    { id: 117, empId: 'EMP-071788', empName: 'Bilal Gharbi', tripId: 3, date: '2025-08-08', status: 'submitted', chanceFactor: 2 },
    { id: 118, empId: 'EMP-072899', empName: 'Soraya Benali', tripId: 3, date: '2025-08-09', status: 'submitted', chanceFactor: 1 },
    { id: 119, empId: 'EMP-073000', empName: 'Adel Hamidi', tripId: 3, date: '2025-08-10', status: 'submitted', chanceFactor: 3 },
    { id: 120, empId: 'EMP-074111', empName: 'Rym Boukhari', tripId: 3, date: '2025-08-11', status: 'submitted', chanceFactor: 1 },
    { id: 121, empId: 'EMP-075222', empName: 'Tarek Messaoudi', tripId: 3, date: '2025-08-12', status: 'submitted', chanceFactor: 2 },
    { id: 122, empId: 'EMP-076333', empName: 'Imane Djelloul', tripId: 3, date: '2025-08-13', status: 'submitted', chanceFactor: 1 },
    { id: 123, empId: 'EMP-077444', empName: 'Walid Chergui', tripId: 3, date: '2025-08-14', status: 'submitted', chanceFactor: 4 },
    { id: 124, empId: 'EMP-078555', empName: 'Dalia Bencherif', tripId: 3, date: '2025-08-15', status: 'submitted', chanceFactor: 1 },
    { id: 125, empId: 'EMP-079666', empName: 'Nabil Oussedik', tripId: 3, date: '2025-08-16', status: 'submitted', chanceFactor: 2 },
    { id: 126, empId: 'EMP-080777', empName: 'Yasmine Kaddour', tripId: 3, date: '2025-08-17', status: 'submitted', chanceFactor: 1 },
    { id: 127, empId: 'EMP-081888', empName: 'Faycal Rahmani', tripId: 3, date: '2025-08-18', status: 'submitted', chanceFactor: 3 },
    { id: 128, empId: 'EMP-082999', empName: 'Salima Boudiaf', tripId: 3, date: '2025-08-19', status: 'submitted', chanceFactor: 1 },
    { id: 129, empId: 'EMP-083100', empName: 'Hamza Zerhouni', tripId: 3, date: '2025-08-20', status: 'submitted', chanceFactor: 2 },
    { id: 130, empId: 'EMP-084211', empName: 'Amel Benhaddou', tripId: 3, date: '2025-08-21', status: 'submitted', chanceFactor: 1 },
    { id: 131, empId: 'EMP-085322', empName: 'Redouane Mekki', tripId: 3, date: '2025-08-22', status: 'submitted', chanceFactor: 1 },
    { id: 132, empId: 'EMP-086433', empName: 'Kheira Bouzidi', tripId: 3, date: '2025-08-23', status: 'submitted', chanceFactor: 6 },
    { id: 133, empId: 'EMP-087544', empName: 'Ilyas Benamar', tripId: 3, date: '2025-08-24', status: 'submitted', chanceFactor: 2 },
    { id: 134, empId: 'EMP-088655', empName: 'Nesrine Hadjadj', tripId: 3, date: '2025-08-25', status: 'submitted', chanceFactor: 1 },
    { id: 135, empId: 'EMP-089766', empName: 'Karim Benmoussa', tripId: 3, date: '2025-08-26', status: 'submitted', chanceFactor: 3 },
    { id: 136, empId: 'EMP-090877', empName: 'Leila Hamdi', tripId: 3, date: '2025-08-27', status: 'submitted', chanceFactor: 1 },
    { id: 137, empId: 'EMP-091988', empName: 'Kamel Boudjemaa', tripId: 3, date: '2025-08-28', status: 'submitted', chanceFactor: 2 },
    { id: 138, empId: 'EMP-092099', empName: 'Samira Khelil', tripId: 3, date: '2025-08-29', status: 'submitted', chanceFactor: 1 },

    // Andalusia Tour (Trip 4) - 31 registrations
    { id: 139, empId: 'EMP-093200', empName: 'Hamza Zerhouni', tripId: 4, date: '2025-08-01', status: 'submitted', chanceFactor: 1 },
    { id: 140, empId: 'EMP-094311', empName: 'Amel Benhaddou', tripId: 4, date: '2025-08-02', status: 'submitted', chanceFactor: 2 },
    { id: 141, empId: 'EMP-095422', empName: 'Redouane Mekki', tripId: 4, date: '2025-08-03', status: 'submitted', chanceFactor: 1 },
    { id: 142, empId: 'EMP-096533', empName: 'Kheira Bouzidi', tripId: 4, date: '2025-08-04', status: 'submitted', chanceFactor: 3 },
    { id: 143, empId: 'EMP-097644', empName: 'Ilyas Benamar', tripId: 4, date: '2025-08-05', status: 'submitted', chanceFactor: 1 },
    { id: 144, empId: 'EMP-098755', empName: 'Nesrine Hadjadj', tripId: 4, date: '2025-08-06', status: 'submitted', chanceFactor: 2 },
    { id: 145, empId: 'EMP-099866', empName: 'Karim Benmoussa', tripId: 4, date: '2025-08-07', status: 'submitted', chanceFactor: 1 },
    { id: 146, empId: 'EMP-100977', empName: 'Leila Hamdi', tripId: 4, date: '2025-08-08', status: 'submitted', chanceFactor: 4 },
    { id: 147, empId: 'EMP-101088', empName: 'Kamel Boudjemaa', tripId: 4, date: '2025-08-09', status: 'submitted', chanceFactor: 1 },
    { id: 148, empId: 'EMP-102199', empName: 'Samira Khelil', tripId: 4, date: '2025-08-10', status: 'submitted', chanceFactor: 2 },
    { id: 149, empId: 'EMP-103300', empName: 'Youcef Belaid', tripId: 4, date: '2025-08-11', status: 'submitted', chanceFactor: 1 },
    { id: 150, empId: 'EMP-104411', empName: 'Houda Zerrouki', tripId: 4, date: '2025-08-12', status: 'submitted', chanceFactor: 3 },
    { id: 151, empId: 'EMP-105522', empName: 'Mourad Tlili', tripId: 4, date: '2025-08-13', status: 'submitted', chanceFactor: 1 },
    { id: 152, empId: 'EMP-106633', empName: 'Aicha Meddah', tripId: 4, date: '2025-08-14', status: 'submitted', chanceFactor: 2 },
    { id: 153, empId: 'EMP-107744', empName: 'Bilal Gharbi', tripId: 4, date: '2025-08-15', status: 'submitted', chanceFactor: 1 },
    { id: 154, empId: 'EMP-108855', empName: 'Soraya Benali', tripId: 4, date: '2025-08-16', status: 'submitted', chanceFactor: 5 },
    { id: 155, empId: 'EMP-109966', empName: 'Adel Hamidi', tripId: 4, date: '2025-08-17', status: 'submitted', chanceFactor: 1 },
    { id: 156, empId: 'EMP-110077', empName: 'Rym Boukhari', tripId: 4, date: '2025-08-18', status: 'submitted', chanceFactor: 2 },
    { id: 157, empId: 'EMP-111188', empName: 'Tarek Messaoudi', tripId: 4, date: '2025-08-19', status: 'submitted', chanceFactor: 1 },
    { id: 158, empId: 'EMP-112299', empName: 'Imane Djelloul', tripId: 4, date: '2025-08-20', status: 'submitted', chanceFactor: 3 },
    { id: 159, empId: 'EMP-113400', empName: 'Walid Chergui', tripId: 4, date: '2025-08-21', status: 'submitted', chanceFactor: 1 },
    { id: 160, empId: 'EMP-114511', empName: 'Dalia Bencherif', tripId: 4, date: '2025-08-22', status: 'submitted', chanceFactor: 2 },
    { id: 161, empId: 'EMP-115622', empName: 'Nabil Oussedik', tripId: 4, date: '2025-08-23', status: 'submitted', chanceFactor: 1 },
    { id: 162, empId: 'EMP-116733', empName: 'Yasmine Kaddour', tripId: 4, date: '2025-08-24', status: 'submitted', chanceFactor: 4 },
    { id: 163, empId: 'EMP-117844', empName: 'Faycal Rahmani', tripId: 4, date: '2025-08-25', status: 'submitted', chanceFactor: 1 },
    { id: 164, empId: 'EMP-118955', empName: 'Salima Boudiaf', tripId: 4, date: '2025-08-26', status: 'submitted', chanceFactor: 2 },
    { id: 165, empId: 'EMP-119066', empName: 'Hamza Zerhouni', tripId: 4, date: '2025-08-27', status: 'submitted', chanceFactor: 1 },
    { id: 166, empId: 'EMP-120177', empName: 'Amel Benhaddou', tripId: 4, date: '2025-08-28', status: 'submitted', chanceFactor: 3 },
    { id: 167, empId: 'EMP-121288', empName: 'Redouane Mekki', tripId: 4, date: '2025-08-29', status: 'submitted', chanceFactor: 1 },
    { id: 168, empId: 'EMP-122399', empName: 'Kheira Bouzidi', tripId: 4, date: '2025-08-30', status: 'submitted', chanceFactor: 2 },
    { id: 169, empId: 'EMP-123500', empName: 'Ilyas Benamar', tripId: 4, date: '2025-08-31', status: 'submitted', chanceFactor: 1 },

    // Umrah Al-Rajabiya (Trip 5) - 67 registrations
    { id: 170, empId: 'EMP-001245', empName: 'Ahmed Benali', tripId: 5, date: '2025-07-22', status: 'submitted', chanceFactor: 3 },
    { id: 171, empId: 'EMP-001876', empName: 'Nadia Bouchama', tripId: 5, date: '2025-07-22', status: 'submitted', chanceFactor: 1 },
    { id: 172, empId: 'EMP-124611', empName: 'Nabil Oussedik', tripId: 5, date: '2025-07-23', status: 'submitted', chanceFactor: 2 },
    { id: 173, empId: 'EMP-125722', empName: 'Yasmine Kaddour', tripId: 5, date: '2025-07-24', status: 'submitted', chanceFactor: 1 },
    { id: 174, empId: 'EMP-126833', empName: 'Faycal Rahmani', tripId: 5, date: '2025-07-25', status: 'submitted', chanceFactor: 4 },
    { id: 175, empId: 'EMP-127944', empName: 'Salima Boudiaf', tripId: 5, date: '2025-07-26', status: 'submitted', chanceFactor: 1 },
    { id: 176, empId: 'EMP-128055', empName: 'Hamza Zerhouni', tripId: 5, date: '2025-07-27', status: 'submitted', chanceFactor: 2 },
    { id: 177, empId: 'EMP-129166', empName: 'Amel Benhaddou', tripId: 5, date: '2025-07-28', status: 'submitted', chanceFactor: 1 },
    { id: 178, empId: 'EMP-130277', empName: 'Redouane Mekki', tripId: 5, date: '2025-07-29', status: 'submitted', chanceFactor: 3 },
    { id: 179, empId: 'EMP-131388', empName: 'Kheira Bouzidi', tripId: 5, date: '2025-07-30', status: 'submitted', chanceFactor: 1 },
    { id: 180, empId: 'EMP-132499', empName: 'Ilyas Benamar', tripId: 5, date: '2025-07-31', status: 'submitted', chanceFactor: 2 },
    { id: 181, empId: 'EMP-133600', empName: 'Nesrine Hadjadj', tripId: 5, date: '2025-08-01', status: 'submitted', chanceFactor: 1 },
    { id: 182, empId: 'EMP-134711', empName: 'Karim Benmoussa', tripId: 5, date: '2025-08-02', status: 'submitted', chanceFactor: 5 },
    { id: 183, empId: 'EMP-135822', empName: 'Leila Hamdi', tripId: 5, date: '2025-08-03', status: 'submitted', chanceFactor: 1 },
    { id: 184, empId: 'EMP-136933', empName: 'Kamel Boudjemaa', tripId: 5, date: '2025-08-04', status: 'submitted', chanceFactor: 2 },
    { id: 185, empId: 'EMP-137044', empName: 'Samira Khelil', tripId: 5, date: '2025-08-05', status: 'submitted', chanceFactor: 1 },
    { id: 186, empId: 'EMP-138155', empName: 'Youcef Belaid', tripId: 5, date: '2025-08-06', status: 'submitted', chanceFactor: 3 },
    { id: 187, empId: 'EMP-139266', empName: 'Houda Zerrouki', tripId: 5, date: '2025-08-07', status: 'submitted', chanceFactor: 1 },
    { id: 188, empId: 'EMP-140377', empName: 'Mourad Tlili', tripId: 5, date: '2025-08-08', status: 'submitted', chanceFactor: 2 },
    { id: 189, empId: 'EMP-141488', empName: 'Aicha Meddah', tripId: 5, date: '2025-08-09', status: 'submitted', chanceFactor: 1 },
    { id: 190, empId: 'EMP-142599', empName: 'Bilal Gharbi', tripId: 5, date: '2025-08-10', status: 'submitted', chanceFactor: 4 },
    { id: 191, empId: 'EMP-143700', empName: 'Soraya Benali', tripId: 5, date: '2025-08-11', status: 'submitted', chanceFactor: 1 },
    { id: 192, empId: 'EMP-144811', empName: 'Adel Hamidi', tripId: 5, date: '2025-08-12', status: 'submitted', chanceFactor: 2 },
    { id: 193, empId: 'EMP-145922', empName: 'Rym Boukhari', tripId: 5, date: '2025-08-13', status: 'submitted', chanceFactor: 1 },
    { id: 194, empId: 'EMP-146033', empName: 'Tarek Messaoudi', tripId: 5, date: '2025-08-14', status: 'submitted', chanceFactor: 3 },
    { id: 195, empId: 'EMP-147144', empName: 'Imane Djelloul', tripId: 5, date: '2025-08-15', status: 'submitted', chanceFactor: 1 },
    { id: 196, empId: 'EMP-148255', empName: 'Walid Chergui', tripId: 5, date: '2025-08-16', status: 'submitted', chanceFactor: 2 },
    { id: 197, empId: 'EMP-149366', empName: 'Dalia Bencherif', tripId: 5, date: '2025-08-17', status: 'submitted', chanceFactor: 1 },
    { id: 198, empId: 'EMP-150477', empName: 'Nabil Oussedik', tripId: 5, date: '2025-08-18', status: 'submitted', chanceFactor: 6 },
    { id: 199, empId: 'EMP-151588', empName: 'Yasmine Kaddour', tripId: 5, date: '2025-08-19', status: 'submitted', chanceFactor: 1 },
    { id: 200, empId: 'EMP-152699', empName: 'Faycal Rahmani', tripId: 5, date: '2025-08-20', status: 'submitted', chanceFactor: 2 },
    { id: 201, empId: 'EMP-153800', empName: 'Salima Boudiaf', tripId: 5, date: '2025-08-21', status: 'submitted', chanceFactor: 1 },
    { id: 202, empId: 'EMP-154911', empName: 'Hamza Zerhouni', tripId: 5, date: '2025-08-22', status: 'submitted', chanceFactor: 3 },
    { id: 203, empId: 'EMP-155022', empName: 'Amel Benhaddou', tripId: 5, date: '2025-08-23', status: 'submitted', chanceFactor: 1 },
    { id: 204, empId: 'EMP-156133', empName: 'Redouane Mekki', tripId: 5, date: '2025-08-24', status: 'submitted', chanceFactor: 2 },
    { id: 205, empId: 'EMP-157244', empName: 'Kheira Bouzidi', tripId: 5, date: '2025-08-25', status: 'submitted', chanceFactor: 1 },
    { id: 206, empId: 'EMP-158355', empName: 'Ilyas Benamar', tripId: 5, date: '2025-08-26', status: 'submitted', chanceFactor: 4 },
    { id: 207, empId: 'EMP-159466', empName: 'Nesrine Hadjadj', tripId: 5, date: '2025-08-27', status: 'submitted', chanceFactor: 1 },
    { id: 208, empId: 'EMP-160577', empName: 'Karim Benmoussa', tripId: 5, date: '2025-08-28', status: 'submitted', chanceFactor: 2 },
    { id: 209, empId: 'EMP-161688', empName: 'Leila Hamdi', tripId: 5, date: '2025-08-29', status: 'submitted', chanceFactor: 1 },
    { id: 210, empId: 'EMP-162799', empName: 'Kamel Boudjemaa', tripId: 5, date: '2025-08-30', status: 'submitted', chanceFactor: 3 },
    { id: 211, empId: 'EMP-163900', empName: 'Samira Khelil', tripId: 5, date: '2025-08-31', status: 'submitted', chanceFactor: 1 },
    { id: 212, empId: 'EMP-164011', empName: 'Youcef Belaid', tripId: 5, date: '2025-09-01', status: 'submitted', chanceFactor: 2 },
    { id: 213, empId: 'EMP-165122', empName: 'Houda Zerrouki', tripId: 5, date: '2025-09-02', status: 'submitted', chanceFactor: 1 },
    { id: 214, empId: 'EMP-166233', empName: 'Mourad Tlili', tripId: 5, date: '2025-09-03', status: 'submitted', chanceFactor: 7 },
    { id: 215, empId: 'EMP-167344', empName: 'Aicha Meddah', tripId: 5, date: '2025-09-04', status: 'submitted', chanceFactor: 1 },
    { id: 216, empId: 'EMP-168455', empName: 'Bilal Gharbi', tripId: 5, date: '2025-09-05', status: 'submitted', chanceFactor: 2 },
    { id: 217, empId: 'EMP-169566', empName: 'Soraya Benali', tripId: 5, date: '2025-09-06', status: 'submitted', chanceFactor: 1 },
    { id: 218, empId: 'EMP-170677', empName: 'Adel Hamidi', tripId: 5, date: '2025-09-07', status: 'submitted', chanceFactor: 3 },
    { id: 219, empId: 'EMP-171788', empName: 'Rym Boukhari', tripId: 5, date: '2025-09-08', status: 'submitted', chanceFactor: 1 },
    { id: 220, empId: 'EMP-172899', empName: 'Tarek Messaoudi', tripId: 5, date: '2025-09-09', status: 'submitted', chanceFactor: 2 },
    { id: 221, empId: 'EMP-173000', empName: 'Imane Djelloul', tripId: 5, date: '2025-09-10', status: 'submitted', chanceFactor: 1 },
    { id: 222, empId: 'EMP-174111', empName: 'Walid Chergui', tripId: 5, date: '2025-09-11', status: 'submitted', chanceFactor: 4 },
    { id: 223, empId: 'EMP-175222', empName: 'Dalia Bencherif', tripId: 5, date: '2025-09-12', status: 'submitted', chanceFactor: 1 },
    { id: 224, empId: 'EMP-176333', empName: 'Nabil Oussedik', tripId: 5, date: '2025-09-13', status: 'submitted', chanceFactor: 2 },
    { id: 225, empId: 'EMP-177444', empName: 'Yasmine Kaddour', tripId: 5, date: '2025-09-14', status: 'submitted', chanceFactor: 1 },
    { id: 226, empId: 'EMP-178555', empName: 'Faycal Rahmani', tripId: 5, date: '2025-09-15', status: 'submitted', chanceFactor: 3 },
    { id: 227, empId: 'EMP-179666', empName: 'Salima Boudiaf', tripId: 5, date: '2025-09-16', status: 'submitted', chanceFactor: 1 },
    { id: 228, empId: 'EMP-180777', empName: 'Hamza Zerhouni', tripId: 5, date: '2025-09-17', status: 'submitted', chanceFactor: 2 },
    { id: 229, empId: 'EMP-181888', empName: 'Amel Benhaddou', tripId: 5, date: '2025-09-18', status: 'submitted', chanceFactor: 1 },
    { id: 230, empId: 'EMP-182999', empName: 'Redouane Mekki', tripId: 5, date: '2025-09-19', status: 'submitted', chanceFactor: 1 },
    { id: 231, empId: 'EMP-183100', empName: 'Kheira Bouzidi', tripId: 5, date: '2025-09-20', status: 'submitted', chanceFactor: 5 },
    { id: 232, empId: 'EMP-184211', empName: 'Ilyas Benamar', tripId: 5, date: '2025-09-21', status: 'submitted', chanceFactor: 2 },
    { id: 233, empId: 'EMP-185322', empName: 'Nesrine Hadjadj', tripId: 5, date: '2025-09-22', status: 'submitted', chanceFactor: 1 },
    { id: 234, empId: 'EMP-186433', empName: 'Karim Benmoussa', tripId: 5, date: '2025-09-23', status: 'submitted', chanceFactor: 3 },
    { id: 235, empId: 'EMP-187544', empName: 'Leila Hamdi', tripId: 5, date: '2025-09-24', status: 'submitted', chanceFactor: 1 },
    { id: 236, empId: 'EMP-188655', empName: 'Kamel Boudjemaa', tripId: 5, date: '2025-09-25', status: 'submitted', chanceFactor: 2 },

    // Hajj 1447 (Trip 6) - 45 registrations, closed
    { id: 237, empId: 'EMP-189766', empName: 'Hamza Zerhouni', tripId: 6, date: '2025-08-01', status: 'submitted', chanceFactor: 2 },
    { id: 238, empId: 'EMP-190877', empName: 'Amel Benhaddou', tripId: 6, date: '2025-08-02', status: 'submitted', chanceFactor: 1 },
    { id: 239, empId: 'EMP-191988', empName: 'Redouane Mekki', tripId: 6, date: '2025-08-03', status: 'submitted', chanceFactor: 3 },
    { id: 240, empId: 'EMP-192099', empName: 'Kheira Bouzidi', tripId: 6, date: '2025-08-04', status: 'submitted', chanceFactor: 1 },
    { id: 241, empId: 'EMP-193200', empName: 'Ilyas Benamar', tripId: 6, date: '2025-08-05', status: 'submitted', chanceFactor: 2 },
    { id: 242, empId: 'EMP-194311', empName: 'Nesrine Hadjadj', tripId: 6, date: '2025-08-06', status: 'submitted', chanceFactor: 1 },
    { id: 243, empId: 'EMP-195422', empName: 'Karim Benmoussa', tripId: 6, date: '2025-08-07', status: 'submitted', chanceFactor: 4 },
    { id: 244, empId: 'EMP-196533', empName: 'Leila Hamdi', tripId: 6, date: '2025-08-08', status: 'submitted', chanceFactor: 1 },
    { id: 245, empId: 'EMP-197644', empName: 'Kamel Boudjemaa', tripId: 6, date: '2025-08-09', status: 'submitted', chanceFactor: 2 },
    { id: 246, empId: 'EMP-198755', empName: 'Samira Khelil', tripId: 6, date: '2025-08-10', status: 'submitted', chanceFactor: 1 },
    { id: 247, empId: 'EMP-199866', empName: 'Youcef Belaid', tripId: 6, date: '2025-08-11', status: 'submitted', chanceFactor: 3 },
    { id: 248, empId: 'EMP-200977', empName: 'Houda Zerrouki', tripId: 6, date: '2025-08-12', status: 'submitted', chanceFactor: 1 },
    { id: 249, empId: 'EMP-201088', empName: 'Mourad Tlili', tripId: 6, date: '2025-08-13', status: 'submitted', chanceFactor: 2 },
    { id: 250, empId: 'EMP-202199', empName: 'Aicha Meddah', tripId: 6, date: '2025-08-14', status: 'submitted', chanceFactor: 1 },
    { id: 251, empId: 'EMP-203300', empName: 'Bilal Gharbi', tripId: 6, date: '2025-08-15', status: 'submitted', chanceFactor: 5 },
    { id: 252, empId: 'EMP-204411', empName: 'Soraya Benali', tripId: 6, date: '2025-08-16', status: 'submitted', chanceFactor: 1 },
    { id: 253, empId: 'EMP-205522', empName: 'Adel Hamidi', tripId: 6, date: '2025-08-17', status: 'submitted', chanceFactor: 2 },
    { id: 254, empId: 'EMP-206633', empName: 'Rym Boukhari', tripId: 6, date: '2025-08-18', status: 'submitted', chanceFactor: 1 },
    { id: 255, empId: 'EMP-207744', empName: 'Tarek Messaoudi', tripId: 6, date: '2025-08-19', status: 'submitted', chanceFactor: 3 },
    { id: 256, empId: 'EMP-208855', empName: 'Imane Djelloul', tripId: 6, date: '2025-08-20', status: 'submitted', chanceFactor: 1 },
    { id: 257, empId: 'EMP-209966', empName: 'Walid Chergui', tripId: 6, date: '2025-08-21', status: 'submitted', chanceFactor: 2 },
    { id: 258, empId: 'EMP-210077', empName: 'Dalia Bencherif', tripId: 6, date: '2025-08-22', status: 'submitted', chanceFactor: 1 },
    { id: 259, empId: 'EMP-211188', empName: 'Nabil Oussedik', tripId: 6, date: '2025-08-23', status: 'submitted', chanceFactor: 4 },
    { id: 260, empId: 'EMP-212299', empName: 'Yasmine Kaddour', tripId: 6, date: '2025-08-24', status: 'submitted', chanceFactor: 1 },
    { id: 261, empId: 'EMP-213400', empName: 'Faycal Rahmani', tripId: 6, date: '2025-08-25', status: 'submitted', chanceFactor: 2 },
    { id: 262, empId: 'EMP-214511', empName: 'Salima Boudiaf', tripId: 6, date: '2025-08-26', status: 'submitted', chanceFactor: 1 },
    { id: 263, empId: 'EMP-215622', empName: 'Hamza Zerhouni', tripId: 6, date: '2025-08-27', status: 'submitted', chanceFactor: 6 },
    { id: 264, empId: 'EMP-216733', empName: 'Amel Benhaddou', tripId: 6, date: '2025-08-28', status: 'submitted', chanceFactor: 1 },
    { id: 265, empId: 'EMP-217844', empName: 'Redouane Mekki', tripId: 6, date: '2025-08-29', status: 'submitted', chanceFactor: 2 },
    { id: 266, empId: 'EMP-218955', empName: 'Kheira Bouzidi', tripId: 6, date: '2025-08-30', status: 'submitted', chanceFactor: 1 },
    { id: 267, empId: 'EMP-219066', empName: 'Ilyas Benamar', tripId: 6, date: '2025-08-31', status: 'submitted', chanceFactor: 3 },
    { id: 268, empId: 'EMP-220177', empName: 'Nesrine Hadjadj', tripId: 6, date: '2025-09-01', status: 'submitted', chanceFactor: 1 },
    { id: 269, empId: 'EMP-221288', empName: 'Karim Benmoussa', tripId: 6, date: '2025-09-02', status: 'submitted', chanceFactor: 2 },
    { id: 270, empId: 'EMP-222399', empName: 'Leila Hamdi', tripId: 6, date: '2025-09-03', status: 'submitted', chanceFactor: 1 },
    { id: 271, empId: 'EMP-223500', empName: 'Kamel Boudjemaa', tripId: 6, date: '2025-09-04', status: 'submitted', chanceFactor: 4 },
    { id: 272, empId: 'EMP-224611', empName: 'Samira Khelil', tripId: 6, date: '2025-09-05', status: 'submitted', chanceFactor: 1 },
    { id: 273, empId: 'EMP-225722', empName: 'Youcef Belaid', tripId: 6, date: '2025-09-06', status: 'submitted', chanceFactor: 2 },
    { id: 274, empId: 'EMP-226833', empName: 'Houda Zerrouki', tripId: 6, date: '2025-09-07', status: 'submitted', chanceFactor: 1 },
    { id: 275, empId: 'EMP-227944', empName: 'Mourad Tlili', tripId: 6, date: '2025-09-08', status: 'submitted', chanceFactor: 3 },
    { id: 276, empId: 'EMP-228055', empName: 'Aicha Meddah', tripId: 6, date: '2025-09-09', status: 'submitted', chanceFactor: 1 },
    { id: 277, empId: 'EMP-229166', empName: 'Bilal Gharbi', tripId: 6, date: '2025-09-10', status: 'submitted', chanceFactor: 2 },
    { id: 278, empId: 'EMP-230277', empName: 'Soraya Benali', tripId: 6, date: '2025-09-11', status: 'submitted', chanceFactor: 1 },
    { id: 279, empId: 'EMP-231388', empName: 'Adel Hamidi', tripId: 6, date: '2025-09-12', status: 'submitted', chanceFactor: 7 },
    { id: 280, empId: 'EMP-232499', empName: 'Rym Boukhari', tripId: 6, date: '2025-09-13', status: 'submitted', chanceFactor: 1 },
    { id: 281, empId: 'EMP-233600', empName: 'Tarek Messaoudi', tripId: 6, date: '2025-09-14', status: 'submitted', chanceFactor: 2 }
  ])

  const winners = ref([
    { id: 1, tripId: 2, empId: 'EMP-005512', empName: 'Rachid Amrani', drawDate: '2025-09-12', recordedBy: 'Admin' },
    { id: 2, tripId: 2, empId: 'EMP-006633', empName: 'Samira Khaled', drawDate: '2025-09-12', recordedBy: 'Admin' }
  ])

  const logs = ref([
    { date: '2025-09-12 16:20', user: 'Admin', action: 'Recorded winners for Constantine Heritage', trip: 'Constantine Heritage' },
    { date: '2025-09-12 14:32', user: 'Ahmed Benali', action: 'Registered for Umrah Al-Rajabiya', trip: 'Umrah Al-Rajabiya' },
    { date: '2025-09-12 11:15', user: 'Admin', action: 'Created trip: Andalusia Tour', trip: 'Andalusia Tour' },
    { date: '2025-09-11 10:05', user: 'Karim Hadj', action: 'Registered for Sahara Discovery', trip: 'Sahara Discovery' }
  ])

  const myRegistrations = computed(() =>
    registrations.value.filter(r => r.empId === employee.value.id)
  )

  const openTrips = computed(() =>
    trips.value.filter(t => t.status === 'open')
  )

  const upcomingTrips = computed(() =>
    trips.value.filter(t => new Date(t.date) > new Date())
  )

  const activeTripsCount = computed(() =>
    trips.value.filter(t => t.status === 'open').length
  )

  const pendingDrawsCount = computed(() =>
    trips.value.filter(t => t.status === 'closed' && !winners.value.some(w => w.tripId === t.id)).length
  )

  // Get total tickets for a trip (sum of all individual chanceFactors)
  function getTripTotalTickets(tripId) {
    return registrations.value
      .filter(r => r.tripId === tripId)
      .reduce((sum, r) => sum + r.chanceFactor, 0)
  }

  function login(id, password, selectedRole) {
    employee.value = {
      name: id,
      id: id,
      department: selectedRole === 'admin' ? 'Personnel' : 'Operations',
      division: selectedRole === 'admin' ? 'Administration' : 'South Division',
      recruitmentDate: '2014-03-12',
      yearsOfService: 11
    }
    role.value = selectedRole
    isLoggedIn.value = true
    return { success: true, user: employee.value }
  }

  function logout() { isLoggedIn.value = false }

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', theme.value)
  }

  function setLang(l) {
    lang.value = l
    document.documentElement.lang = l
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'
  }

  function getRegStatus(reg) {
    const tripWinners = winners.value.filter(w => w.tripId === reg.tripId)
    if (tripWinners.length > 0) {
      return tripWinners.some(w => w.empId === reg.empId) ? 'accepted' : 'rejected'
    }
    return 'submitted'
  }

  function registerForTrip(tripId) {
    const tr = trips.value.find(t => t.id === tripId)
    if (!tr) return
    // Mock: assign random chanceFactor (1-4 mostly, rarely 5-7)
    const rand = Math.random()
    let cf = 1
    if (rand < 0.55) cf = 1
    else if (rand < 0.80) cf = 2
    else if (rand < 0.92) cf = 3
    else if (rand < 0.97) cf = 4
    else if (rand < 0.99) cf = 5 + Math.floor(Math.random() * 2) // 5 or 6
    else cf = 7

    registrations.value.push({
      id: Date.now(),
      empId: employee.value.id,
      empName: employee.value.name,
      tripId,
      date: new Date().toISOString().slice(0, 10),
      status: 'submitted',
      chanceFactor: cf
    })
    tr.registered += 1
    addLog(employee.value.name, `Registered for ${tr.name}`, tr.name)
  }

  function addTrip(data) {
    trips.value.unshift({ id: Date.now(), ...data, registered: 0, status: 'open' })
    addLog('Admin', `Created trip: ${data.name}`, data.name)
  }

  function updateTrip(id, data) {
    const tr = trips.value.find(t => t.id === id)
    if (tr) Object.assign(tr, data)
    addLog('Admin', `Updated trip: ${data.name}`, data.name)
  }

  function addWinner(data) {
    winners.value.push({ id: Date.now(), ...data, recordedBy: 'Admin' })
    const tr = trips.value.find(t => t.id === data.tripId)
    addLog('Admin', `Recorded winner ${data.empName} for ${tr?.name}`, tr?.name)
  }

  function addLog(user, action, trip) {
    logs.value.unshift({
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      user, action, trip
    })
  }

  function toast(msg, type = 'info') {
    const id = Date.now()
    toasts.value.push({ id, msg, type })
    setTimeout(() => { toasts.value = toasts.value.filter(t => t.id !== id) }, 3000)
  }

  function openModal(content, size = '') {
    modalContent.value = content
    modalSize.value = size
    modalOpen.value = true
  }

  function closeModal() {
    modalOpen.value = false
    modalContent.value = null
  }

  return {
    isLoggedIn, role, employee, theme, lang, filter, adminSearch,
    drawTripId, toasts, modalContent, modalOpen, modalSize,
    trips, registrations, winners, logs,
    myRegistrations, openTrips, upcomingTrips, activeTripsCount, pendingDrawsCount,
    getTripTotalTickets,
    login, logout, toggleTheme, setLang, getRegStatus,
    registerForTrip, addTrip, updateTrip, addWinner,
    addLog, toast, openModal, closeModal
  }
})