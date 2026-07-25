export interface Suspect {
  id: string
  name: string
  alias?: string
  age: number
  district: string
  riskScore: number // 0-100
  status: 'Wanted' | 'Under Surveillance' | 'In Custody' | 'Released on Bail'
  linkedCases: string[]
  gang?: string
  lastSeen: string
}

export interface FIRCase {
  id: string
  title: string
  type: string
  district: string
  station: string
  dateFiled: string
  status: 'Active' | 'Closed' | 'Under Investigation' | 'Cold Case'
  officer: string
  suspects: string[]
  summary: string
}

export interface Hotspot {
  id: string
  area: string
  district: string
  crimeType: string
  incidents30d: number
  trend: number // % change
  peakTime: string
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Critical'
}

export interface Gang {
  id: string
  name: string
  district: string
  members: number
  primaryActivity: string
  status: 'Active' | 'Dismantled' | 'Monitoring'
}

export interface Officer {
  id: string
  name: string
  rank: string
  station: string
  activeCases: number
}

export const districts = [
  'Bengaluru Urban', 'Mysuru', 'Shivamogga', 'Mangaluru', 'Hubballi-Dharwad',
  'Belagavi', 'Tumakuru', 'Ballari', 'Kalaburagi', 'Davanagere',
]

export const policeStations = [
  'Cubbon Park PS', 'Majestic PS', 'KR Market PS', 'Whitefield PS', 'Indiranagar PS',
  'Mysuru Devaraja PS', 'Shivamogga Town PS', 'Mangaluru North PS', 'Hubballi Old City PS', 'Belagavi Camp PS',
]

export const suspects: Suspect[] = [
  { id: 'SUS-1042', name: 'Arun Kumar', alias: 'Kicha', age: 27, district: 'Bengaluru Urban', riskScore: 88, status: 'Wanted', linkedCases: ['CR-2026-0142', 'CR-2026-0187'], gang: 'Majestic Chain Snatchers', lastSeen: 'Majestic Bus Stand, 19 Jul 2026' },
  { id: 'SUS-1043', name: 'Imran Khan', alias: 'Immu', age: 31, district: 'Bengaluru Urban', riskScore: 82, status: 'Wanted', linkedCases: ['CR-2026-0142', 'CR-2026-0203'], gang: 'Majestic Chain Snatchers', lastSeen: 'KR Market, 21 Jul 2026' },
  { id: 'SUS-1088', name: 'Ravi Kumar', alias: 'Ravi Bhai', age: 34, district: 'Mysuru', riskScore: 91, status: 'Under Surveillance', linkedCases: ['CR-2026-0098', 'CR-2026-0110', 'CR-2026-0233'], gang: 'Mysuru Ganja Network', lastSeen: 'Devaraja Market, 22 Jul 2026' },
  { id: 'SUS-1091', name: 'Suresh Naik', age: 29, district: 'Shivamogga', riskScore: 76, status: 'Wanted', linkedCases: ['CR-2026-0156'], gang: 'Shivamogga Timber Cartel', lastSeen: 'Sagar Road, 15 Jul 2026' },
  { id: 'SUS-1105', name: 'Farhan Sheikh', alias: 'Chotu', age: 22, district: 'Bengaluru Urban', riskScore: 64, status: 'Released on Bail', linkedCases: ['CR-2026-0203'], lastSeen: 'Shivajinagar, 10 Jul 2026' },
  { id: 'SUS-1112', name: 'Manjunath Gowda', age: 38, district: 'Mysuru', riskScore: 58, status: 'In Custody', linkedCases: ['CR-2026-0110'], lastSeen: 'Mysuru Central Jail, 24 Jul 2026' },
  { id: 'SUS-1120', name: 'Vikram Reddy', alias: 'Vicky', age: 26, district: 'Ballari', riskScore: 85, status: 'Wanted', linkedCases: ['CR-2026-0271'], gang: 'Ballari Mining Racket', lastSeen: 'Sandur Road, 20 Jul 2026' },
  { id: 'SUS-1134', name: 'Naveen D Souza', age: 24, district: 'Mangaluru', riskScore: 47, status: 'Under Surveillance', linkedCases: ['CR-2026-0289'], lastSeen: 'Hampankatta, 23 Jul 2026' },
]

export const gangs: Gang[] = [
  { id: 'GNG-01', name: 'Majestic Chain Snatchers', district: 'Bengaluru Urban', members: 6, primaryActivity: 'Chain snatching, mobile theft', status: 'Active' },
  { id: 'GNG-02', name: 'Mysuru Ganja Network', district: 'Mysuru', members: 11, primaryActivity: 'Narcotics distribution', status: 'Active' },
  { id: 'GNG-03', name: 'Shivamogga Timber Cartel', district: 'Shivamogga', members: 8, primaryActivity: 'Illegal timber trade, extortion', status: 'Monitoring' },
  { id: 'GNG-04', name: 'Ballari Mining Racket', district: 'Ballari', members: 14, primaryActivity: 'Illegal mining, land grabbing', status: 'Active' },
  { id: 'GNG-05', name: 'KR Puram Auto Lifters', district: 'Bengaluru Urban', members: 5, primaryActivity: 'Two-wheeler theft', status: 'Dismantled' },
]

export const firCases: FIRCase[] = [
  { id: 'CR-2026-0142', title: 'Chain snatching near Majestic Bus Stand', type: 'Robbery', district: 'Bengaluru Urban', station: 'Majestic PS', dateFiled: '2026-07-14', status: 'Active', officer: 'SI Prakash Rao', suspects: ['SUS-1042', 'SUS-1043'], summary: 'Two unidentified men on a motorcycle snatched a gold chain from a woman near Majestic Bus Stand at approximately 9:15 PM. CCTV footage from the KSRTC terminus links the suspects to a similar incident at KR Market four days earlier.' },
  { id: 'CR-2026-0187', title: 'Mobile phone snatching, Cubbon Park', type: 'Robbery', district: 'Bengaluru Urban', station: 'Cubbon Park PS', dateFiled: '2026-07-18', status: 'Under Investigation', officer: 'SI Prakash Rao', suspects: ['SUS-1042'], summary: 'Victim reported mobile phone snatched while walking near Cubbon Park metro gate. Modus operandi matches CR-2026-0142.' },
  { id: 'CR-2026-0203', title: 'Two-wheeler theft, Shivajinagar', type: 'Vehicle Theft', district: 'Bengaluru Urban', station: 'Majestic PS', dateFiled: '2026-07-20', status: 'Active', officer: 'ASI Deepa Nair', suspects: ['SUS-1043', 'SUS-1105'], summary: 'A parked Activa was reported stolen from outside a shop on Shivajinagar main road. Suspect Farhan Sheikh was identified via a pawn shop transaction.' },
  { id: 'CR-2026-0098', title: 'Narcotics seizure, Devaraja Market', type: 'Narcotics', district: 'Mysuru', station: 'Mysuru Devaraja PS', dateFiled: '2026-06-30', status: 'Under Investigation', officer: 'CI Lakshmi Devi', suspects: ['SUS-1088'], summary: '2.4 kg of ganja seized during a routine vehicle check. Suspect linked to a wider distribution network operating out of Devaraja Market.' },
  { id: 'CR-2026-0110', title: 'Assault during property dispute', type: 'Assault', district: 'Mysuru', station: 'Mysuru Devaraja PS', dateFiled: '2026-07-02', status: 'Closed', officer: 'CI Lakshmi Devi', suspects: ['SUS-1088', 'SUS-1112'], summary: 'Physical altercation between two parties over a disputed land boundary escalated to assault with blunt objects. One suspect apprehended on-site.' },
  { id: 'CR-2026-0156', title: 'Extortion complaint, Sagar Road timber yard', type: 'Extortion', district: 'Shivamogga', station: 'Shivamogga Town PS', dateFiled: '2026-07-10', status: 'Active', officer: 'SI Manoj Hegde', suspects: ['SUS-1091'], summary: 'Timber yard owner reported repeated extortion calls demanding protection money, tied to a known cartel operating in the Sagar Road belt.' },
  { id: 'CR-2026-0233', title: 'Suspicious financial transaction, Mysuru', type: 'Financial Crime', district: 'Mysuru', station: 'Mysuru Devaraja PS', dateFiled: '2026-07-19', status: 'Under Investigation', officer: 'CI Lakshmi Devi', suspects: ['SUS-1088'], summary: 'Bank flagged a series of structured cash deposits inconsistent with declared income, believed to be linked to narcotics proceeds.' },
  { id: 'CR-2026-0271', title: 'Illegal mining site, Sandur Road', type: 'Illegal Mining', district: 'Ballari', station: 'Ballari PS', dateFiled: '2026-07-16', status: 'Active', officer: 'DySP Ramesh Gowda', suspects: ['SUS-1120'], summary: 'Survey team discovered unauthorised excavation on reserved forest land. Vehicle registration traced to a known racket leader.' },
  { id: 'CR-2026-0289', title: 'Coastal smuggling attempt, Hampankatta', type: 'Smuggling', district: 'Mangaluru', station: 'Mangaluru North PS', dateFiled: '2026-07-21', status: 'Under Investigation', officer: 'SI Anitha Shetty', suspects: ['SUS-1134'], summary: 'Coast guard intercepted a small vessel near Hampankatta harbour carrying undeclared electronic goods.' },
  { id: 'CR-2026-4587', title: 'Residential burglary, Indiranagar', type: 'Burglary', district: 'Bengaluru Urban', station: 'Indiranagar PS', dateFiled: '2026-07-22', status: 'Under Investigation', officer: 'SI Prakash Rao', suspects: [], summary: 'Unidentified intruders entered a residence via the rear balcony while occupants were away, taking jewellery and electronics valued at approximately ₹4.8 lakh. No forced entry at the main door; grille lock suspected to have been tampered with.' },
]

export const hotspots: Hotspot[] = [
  { id: 'HS-01', area: 'Majestic', district: 'Bengaluru Urban', crimeType: 'Robbery / Chain Snatching', incidents30d: 14, trend: 18, peakTime: '8 PM – 11 PM', riskLevel: 'Critical' },
  { id: 'HS-02', area: 'Cubbon Park', district: 'Bengaluru Urban', crimeType: 'Robbery / Mobile Theft', incidents30d: 9, trend: 12, peakTime: '7 PM – 10 PM', riskLevel: 'High' },
  { id: 'HS-03', area: 'KR Market', district: 'Bengaluru Urban', crimeType: 'Robbery / Pickpocketing', incidents30d: 11, trend: 6, peakTime: '6 PM – 9 PM', riskLevel: 'High' },
  { id: 'HS-04', area: 'Devaraja Market', district: 'Mysuru', crimeType: 'Narcotics', incidents30d: 7, trend: 22, peakTime: '9 PM – 1 AM', riskLevel: 'High' },
  { id: 'HS-05', area: 'Sagar Road', district: 'Shivamogga', crimeType: 'Extortion', incidents30d: 4, trend: 9, peakTime: 'Daytime, business hours', riskLevel: 'Moderate' },
  { id: 'HS-06', area: 'Hampankatta', district: 'Mangaluru', crimeType: 'Smuggling', incidents30d: 3, trend: -14, peakTime: 'Late night', riskLevel: 'Moderate' },
  { id: 'HS-07', area: 'Sandur Road', district: 'Ballari', crimeType: 'Illegal Mining', incidents30d: 5, trend: 31, peakTime: 'Off-hours, unmanned', riskLevel: 'Critical' },
  { id: 'HS-08', area: 'Shivajinagar', district: 'Bengaluru Urban', crimeType: 'Vehicle Theft', incidents30d: 8, trend: -4, peakTime: '11 PM – 3 AM', riskLevel: 'Moderate' },
]

export const officers: Officer[] = [
  { id: 'OFF-01', name: 'Prakash Rao', rank: 'Sub-Inspector', station: 'Majestic PS', activeCases: 5 },
  { id: 'OFF-02', name: 'Deepa Nair', rank: 'Asst. Sub-Inspector', station: 'Majestic PS', activeCases: 3 },
  { id: 'OFF-03', name: 'Lakshmi Devi', rank: 'Circle Inspector', station: 'Mysuru Devaraja PS', activeCases: 7 },
  { id: 'OFF-04', name: 'Manoj Hegde', rank: 'Sub-Inspector', station: 'Shivamogga Town PS', activeCases: 2 },
  { id: 'OFF-05', name: 'Ramesh Gowda', rank: 'Deputy SP', station: 'Ballari PS', activeCases: 4 },
  { id: 'OFF-06', name: 'Anitha Shetty', rank: 'Sub-Inspector', station: 'Mangaluru North PS', activeCases: 3 },
]

export const currentOfficer = {
  name: 'Inspector Kavya Reddy',
  badgeId: 'KA-SCRB-2291',
  rank: 'Circle Inspector',
  unit: 'State Crime Records Bureau, Karnataka',
  station: 'SCRB HQ, Bengaluru',
}

export const analyticsSummary = {
  totalCrimes: { value: 4218, trend: 6.2 },
  activeCases: { value: 312, trend: -3.1 },
  repeatOffenders: { value: 87, trend: 4.5 },
  highRiskAreas: { value: 11, trend: 9.0 },
  wantedCriminals: { value: 34, trend: 2.4 },
}

export const crimeTrendSeries = [
  { month: 'Feb', robbery: 62, narcotics: 24, theft: 88, assault: 40 },
  { month: 'Mar', robbery: 71, narcotics: 29, theft: 92, assault: 38 },
  { month: 'Apr', robbery: 68, narcotics: 33, theft: 97, assault: 44 },
  { month: 'May', robbery: 79, narcotics: 31, theft: 101, assault: 41 },
  { month: 'Jun', robbery: 85, narcotics: 38, theft: 108, assault: 47 },
  { month: 'Jul', robbery: 96, narcotics: 42, theft: 112, assault: 45 },
]

export const districtCrimeShare = [
  { district: 'Bengaluru Urban', value: 38 },
  { district: 'Mysuru', value: 17 },
  { district: 'Ballari', value: 11 },
  { district: 'Shivamogga', value: 9 },
  { district: 'Mangaluru', value: 8 },
  { district: 'Others', value: 17 },
]

export const savedInvestigations = [
  { id: 'INV-01', title: 'Majestic Chain Snatchers — pattern link', pinnedAt: '22 Jul 2026' },
  { id: 'INV-02', title: 'Mysuru narcotics network expansion', pinnedAt: '20 Jul 2026' },
  { id: 'INV-03', title: 'FIR CR-2026-4587 burglary summary', pinnedAt: '22 Jul 2026' },
]

export const recentSearches = [
  'Robbery hotspots Bengaluru last 30 days',
  'Repeat offenders in Mysuru',
  'Suspects linked to Ravi Kumar',
  'Predict next hotspot',
  'Gangs active in Shivamogga',
]
