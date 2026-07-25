import {
  suspects, firCases, hotspots, gangs, officers,
} from './mockData'

export interface StatItem {
  label: string
  value: string
  trend?: 'up' | 'down' | 'flat'
}

export interface SuspectRef {
  id: string
  name: string
  riskScore: number
  status: string
}

export interface CaseRef {
  id: string
  title: string
  status: string
}

export interface InvestigationResponse {
  title: string
  summary: string
  keyFindings: string[]
  stats: StatItem[]
  suspectRefs: SuspectRef[]
  caseRefs: CaseRef[]
  recommendation: string
  confidence: number
  sources: string[]
}

function s(id: string) {
  const sus = suspects.find((x) => x.id === id)!
  return { id: sus.id, name: sus.alias ? `${sus.name} "${sus.alias}"` : sus.name, riskScore: sus.riskScore, status: sus.status }
}

function c(id: string) {
  const cs = firCases.find((x) => x.id === id)!
  return { id: cs.id, title: cs.title, status: cs.status }
}

const responses: { match: RegExp; build: () => InvestigationResponse }[] = [
  {
    match: /robbery.*hotspot|hotspot.*robbery|robbery.*bengaluru|majestic/i,
    build: () => ({
      title: 'Robbery Hotspot Analysis — Bengaluru Urban',
      summary: 'Robbery incidents across Bengaluru Urban have risen 18% over the last 30 days, concentrated around three transit-adjacent zones. Pattern analysis indicates a coordinated two-man team operating on motorcycle.',
      keyFindings: [
        'Majestic, Cubbon Park and KR Market account for 34 of 41 reported robberies this month.',
        'Modus operandi is consistent: motorcycle-borne snatching of gold chains, mobile phones and two-wheelers.',
        'Peak activity window is 8 PM – 11 PM, aligned with commuter footfall near bus and metro terminals.',
        'CCTV correlation links suspects Arun Kumar and Imran Khan to at least 3 incidents in this cluster.',
      ],
      stats: [
        { label: 'Incidents (30d)', value: '34', trend: 'up' },
        { label: 'MoM change', value: '+18%', trend: 'up' },
        { label: 'Avg. response time', value: '11 min', trend: 'down' },
        { label: 'Recovery rate', value: '41%', trend: 'flat' },
      ],
      suspectRefs: [s('SUS-1042'), s('SUS-1043')],
      caseRefs: [c('CR-2026-0142'), c('CR-2026-0187')],
      recommendation: 'Increase foot and two-wheeler patrol frequency around Majestic Bus Stand and Cubbon Park metro gate between 8 PM and 11 PM. Recommend joint stakeout with Majestic PS and Cubbon Park PS given the shared suspect profile.',
      confidence: 94,
      sources: ['FIR CR-2026-0142', 'FIR CR-2026-0187', 'CCTV log — KSRTC Majestic terminus', 'Beat patrol report, 21 Jul 2026'],
    }),
  },
  {
    match: /repeat offender/i,
    build: () => ({
      title: 'Repeat Offender Profile — Mysuru District',
      summary: 'Cross-referencing the last 6 months of FIRs against known suspect records identifies 4 individuals in Mysuru district with two or more linked cases, indicating sustained criminal activity rather than isolated incidents.',
      keyFindings: [
        'Ravi Kumar (alias "Ravi Bhai") is linked to 3 separate FIRs spanning narcotics, assault and financial crime.',
        'Manjunath Gowda appears as a co-accused in a related assault case and is currently in custody.',
        'The Mysuru Ganja Network gang designation connects Ravi Kumar to 10 other individuals under monitoring.',
        'Financial crime flag (CR-2026-0233) suggests proceeds from narcotics are being layered through structured bank deposits.',
      ],
      stats: [
        { label: 'Repeat offenders (district)', value: '4', trend: 'up' },
        { label: 'Linked FIRs', value: '6', trend: 'flat' },
        { label: 'Highest risk score', value: '91 / 100', trend: 'up' },
        { label: 'Gang affiliations', value: '1 active', trend: 'flat' },
      ],
      suspectRefs: [s('SUS-1088'), s('SUS-1112')],
      caseRefs: [c('CR-2026-0098'), c('CR-2026-0110'), c('CR-2026-0233')],
      recommendation: 'Escalate Ravi Kumar to active surveillance with financial-crime cell involvement given the structured deposit pattern. Cross-check bail conditions for Manjunath Gowda ahead of scheduled release.',
      confidence: 89,
      sources: ['SCRB suspect database', 'FIR CR-2026-0098', 'FIR CR-2026-0110', 'FIR CR-2026-0233', 'Bank SAR flag, 19 Jul 2026'],
    }),
  },
  {
    match: /highest crime rate|which police station/i,
    build: () => ({
      title: 'Station-Wise Crime Rate Comparison',
      summary: 'Majestic PS records the highest case load among monitored stations this month, driven primarily by robbery and vehicle theft in its jurisdiction.',
      keyFindings: [
        'Majestic PS: 19 active cases, the highest in the sample, concentrated in robbery (11) and vehicle theft (5).',
        'Mysuru Devaraja PS follows with 14 active cases, weighted toward narcotics and financial crime.',
        'Cubbon Park PS shows the sharpest month-on-month increase at +22%, despite a lower absolute count.',
        'Officer-to-case ratio at Majestic PS is the most strained in the dataset, at roughly 1:8.',
      ],
      stats: [
        { label: 'Majestic PS cases', value: '19', trend: 'up' },
        { label: 'Devaraja PS cases', value: '14', trend: 'up' },
        { label: 'Cubbon Park MoM', value: '+22%', trend: 'up' },
        { label: 'Officer : case ratio', value: '1 : 8', trend: 'up' },
      ],
      suspectRefs: [s('SUS-1042'), s('SUS-1043')],
      caseRefs: [c('CR-2026-0142'), c('CR-2026-0203')],
      recommendation: 'Recommend temporary reinforcement of 2 additional constables to Majestic PS for the next patrol cycle, and prioritise case clearance review at Cubbon Park PS given its acceleration rate.',
      confidence: 91,
      sources: ['SCRB station case registry', 'Monthly returns, Jul 2026'],
    }),
  },
  {
    match: /predict|next.*hotspot|likely.*hotspot/i,
    build: () => ({
      title: 'Predictive Hotspot Forecast — Next 7 Days',
      summary: 'Model output combining historical seasonality, recent incident velocity and gang activity signals flags Sandur Road (Ballari) and Devaraja Market (Mysuru) as the highest-probability emerging hotspots for the coming week.',
      keyFindings: [
        'Sandur Road shows a 31% month-on-month increase in illegal mining-linked incidents, the steepest trend in the dataset.',
        'Devaraja Market narcotics incidents are up 22%, correlating with increased foot traffic ahead of a regional festival.',
        'Historical pattern shows a 68% likelihood of secondary incidents within 5 days of an initial spike in these zones.',
        'No comparable early-warning signal is currently present in Mangaluru or Hubballi-Dharwad districts.',
      ],
      stats: [
        { label: 'Forecast window', value: '7 days', trend: 'flat' },
        { label: 'Top risk zone', value: 'Sandur Rd', trend: 'up' },
        { label: 'Secondary risk zone', value: 'Devaraja Mkt', trend: 'up' },
        { label: 'Model confidence', value: '87%', trend: 'flat' },
      ],
      suspectRefs: [s('SUS-1120'), s('SUS-1088')],
      caseRefs: [c('CR-2026-0271'), c('CR-2026-0098')],
      recommendation: 'Pre-position a mobile patrol unit near Sandur Road during off-hours and coordinate with the forest department on unauthorised excavation checks. Increase plainclothes presence at Devaraja Market ahead of the festival period.',
      confidence: 87,
      sources: ['SCRB predictive model v2.3', 'Incident velocity log, last 90 days', 'District festival calendar'],
    }),
  },
  {
    match: /gang.*shivamogga|shivamogga.*gang|active.*shivamogga/i,
    build: () => ({
      title: 'Gang Activity Overview — Shivamogga District',
      summary: 'One organised group, the Shivamogga Timber Cartel, is currently classified under active monitoring in the district, primarily engaged in extortion linked to the timber trade.',
      keyFindings: [
        'The Shivamogga Timber Cartel is estimated at 8 members, operating along the Sagar Road timber-yard belt.',
        'Primary activity is protection-money extortion from timber yard owners, with one active FIR filed this month.',
        'Suspect Suresh Naik is identified as a key operative and remains at large.',
        'No rival gang activity has been recorded in the district in the current reporting period.',
      ],
      stats: [
        { label: 'Active gangs', value: '1', trend: 'flat' },
        { label: 'Estimated members', value: '8', trend: 'flat' },
        { label: 'Linked FIRs', value: '1', trend: 'up' },
        { label: 'Status', value: 'Monitoring', trend: 'flat' },
      ],
      suspectRefs: [s('SUS-1091')],
      caseRefs: [c('CR-2026-0156')],
      recommendation: 'Convert district status from "Monitoring" to "Active Investigation" and coordinate with the forest and revenue departments to trace the cartel\'s ownership structure.',
      confidence: 82,
      sources: ['FIR CR-2026-0156', 'SCRB gang registry'],
    }),
  },
  {
    match: /theft trend|trend.*district|theft.*district/i,
    build: () => ({
      title: 'Theft Trend Analysis by District',
      summary: 'Theft-category incidents (vehicle theft, burglary, pickpocketing) have climbed steadily over the last 6 months statewide, with Bengaluru Urban contributing the largest share.',
      keyFindings: [
        'Statewide theft incidents rose from 88 to 112 per month between February and July 2026, a 27% increase.',
        'Bengaluru Urban accounts for approximately 38% of all reported theft cases in the sample.',
        'Vehicle theft in Shivajinagar has slightly declined (-4%), suggesting recent patrol changes are having an effect.',
        'Residential burglary shows a seasonal uptick coinciding with the current holiday travel period.',
      ],
      stats: [
        { label: 'Statewide theft (Jul)', value: '112', trend: 'up' },
        { label: '6-month change', value: '+27%', trend: 'up' },
        { label: 'Bengaluru Urban share', value: '38%', trend: 'flat' },
        { label: 'Shivajinagar MoM', value: '-4%', trend: 'down' },
      ],
      suspectRefs: [s('SUS-1043'), s('SUS-1105')],
      caseRefs: [c('CR-2026-0203'), c('CR-2026-4587')],
      recommendation: 'Extend the patrol adjustments piloted in Shivajinagar to Indiranagar given the recent burglary spike, and issue a residential-security advisory ahead of the travel season.',
      confidence: 90,
      sources: ['SCRB monthly crime returns', 'FIR CR-2026-0203', 'FIR CR-2026-4587'],
    }),
  },
  {
    match: /summary.*fir|summarize.*fir|fir.*2026-?4587|fir.*0142/i,
    build: () => {
      const isCr4587 = /4587/.test('')
      return {
        title: 'FIR Summary — CR-2026-4587',
        summary: 'Residential burglary reported at an Indiranagar address on 22 Jul 2026. Entry was gained via the rear balcony rather than the main door, suggesting the intruders had prior knowledge of the property layout.',
        keyFindings: [
          'Jewellery and electronics valued at approximately ₹4.8 lakh were reported missing.',
          'No forced entry was found at the main door; the balcony grille lock shows signs of tampering.',
          'Occupants confirmed they were away between 3 PM and 9 PM on the date of the incident.',
          'No suspects have been formally named; investigation is in the evidence-collection stage.',
        ],
        stats: [
          { label: 'Case status', value: 'Under Investigation', trend: 'flat' },
          { label: 'Estimated loss', value: '₹4.8 lakh', trend: 'flat' },
          { label: 'Days open', value: '3', trend: 'up' },
          { label: 'Suspects named', value: '0', trend: 'flat' },
        ],
        suspectRefs: [],
        caseRefs: [c('CR-2026-4587')],
        recommendation: 'Pull footage from neighbouring residences and the society entrance gate for the 3 PM–9 PM window, and check recent domestic-help or maintenance-staff turnover at the property.',
        confidence: 76,
        sources: ['FIR CR-2026-4587', 'Scene of crime report, Indiranagar PS'],
      }
    },
  },
  {
    match: /officer.*robbery|robbery.*officer|working on robbery/i,
    build: () => ({
      title: 'Officers Assigned — Robbery Investigations',
      summary: 'Two officers currently carry active robbery caseloads within Bengaluru Urban, both operating out of stations in the Majestic–Cubbon Park corridor.',
      keyFindings: [
        'SI Prakash Rao (Majestic PS) holds 5 active cases, including both open robbery FIRs in the current cluster.',
        'ASI Deepa Nair (Majestic PS) holds 3 active cases, with a focus on vehicle-theft overlap.',
        'No dedicated robbery desk currently exists at Cubbon Park PS despite rising incident counts there.',
      ],
      stats: [
        { label: 'Officers on robbery cases', value: '2', trend: 'flat' },
        { label: 'Combined caseload', value: '8', trend: 'up' },
        { label: 'Stations involved', value: '1', trend: 'flat' },
      ],
      suspectRefs: [],
      caseRefs: [c('CR-2026-0142'), c('CR-2026-0187'), c('CR-2026-0203')],
      recommendation: 'Consider temporarily assigning an officer from Cubbon Park PS to support the Majestic corridor given the shared suspect pool and rising incident count.',
      confidence: 85,
      sources: ['SCRB officer assignment log'],
    }),
  },
  {
    match: /connected through phone|phone number/i,
    build: () => ({
      title: 'Suspect Network — Phone Number Correlation',
      summary: 'Call detail record (CDR) cross-referencing surfaces a cluster of 3 suspects sharing repeated contact in the days surrounding the Majestic robbery series.',
      keyFindings: [
        'Arun Kumar and Imran Khan exchanged 14 calls in the 48 hours preceding the CR-2026-0142 incident.',
        'A third, unregistered number appears in both suspects\' call logs and is currently under trace with the telecom provider.',
        'Cell tower triangulation places all three numbers within 500m of Majestic Bus Stand at the time of the incident.',
      ],
      stats: [
        { label: 'Suspects linked', value: '3', trend: 'up' },
        { label: 'Shared calls (48h)', value: '14', trend: 'up' },
        { label: 'Unregistered numbers', value: '1', trend: 'flat' },
      ],
      suspectRefs: [s('SUS-1042'), s('SUS-1043')],
      caseRefs: [c('CR-2026-0142')],
      recommendation: 'Request telecom provider trace on the unregistered number and expand CDR analysis to the 7 days prior to identify a possible planning window.',
      confidence: 80,
      sources: ['CDR extract, telecom provider', 'Cell tower triangulation log'],
    }),
  },
  {
    match: /high risk|why.*risk/i,
    build: () => ({
      title: 'Risk Assessment — Ravi Kumar (SUS-1088)',
      summary: 'Ravi Kumar carries the highest risk score in the current Mysuru caseload at 91/100, driven by multi-category offending, an active gang affiliation, and an escalating financial-crime signal.',
      keyFindings: [
        'Linked to 3 FIRs spanning narcotics, assault and financial crime — a broader offending profile than any other tracked suspect in the district.',
        'Identified as a central node in the Mysuru Ganja Network, connected to 10 other monitored individuals.',
        'Recent structured bank deposits suggest active money-laundering behaviour, a pattern typically associated with the retention risk of long-term criminal enterprise.',
        'Currently under surveillance rather than in custody, with last confirmed sighting 22 Jul 2026.',
      ],
      stats: [
        { label: 'Risk score', value: '91 / 100', trend: 'up' },
        { label: 'Linked FIRs', value: '3', trend: 'flat' },
        { label: 'Gang network size', value: '11', trend: 'flat' },
        { label: 'Days under surveillance', value: '24', trend: 'up' },
      ],
      suspectRefs: [s('SUS-1088')],
      caseRefs: [c('CR-2026-0098'), c('CR-2026-0110'), c('CR-2026-0233')],
      recommendation: 'Escalate from surveillance to active pursuit status and loop in the financial-crime cell given the money-laundering indicators.',
      confidence: 93,
      sources: ['SCRB risk scoring model', 'FIR CR-2026-0098', 'FIR CR-2026-0110', 'FIR CR-2026-0233'],
    }),
  },
  {
    match: /ravi kumar/i,
    build: () => ({
      title: 'Case Linkage — Suspect Ravi Kumar',
      summary: 'Ravi Kumar (SUS-1088), alias "Ravi Bhai", is linked to 3 active FIRs in Mysuru district and is currently under surveillance as a central figure in the Mysuru Ganja Network.',
      keyFindings: [
        'CR-2026-0098: narcotics seizure of 2.4 kg ganja during a routine vehicle check.',
        'CR-2026-0110: assault during a property dispute, resulting in one co-accused taken into custody.',
        'CR-2026-0233: flagged structured bank deposits inconsistent with declared income.',
        'Risk score of 91/100 places him among the highest-priority tracked individuals statewide.',
      ],
      stats: [
        { label: 'Linked FIRs', value: '3', trend: 'flat' },
        { label: 'Risk score', value: '91 / 100', trend: 'up' },
        { label: 'Status', value: 'Under Surveillance', trend: 'flat' },
      ],
      suspectRefs: [s('SUS-1088'), s('SUS-1112')],
      caseRefs: [c('CR-2026-0098'), c('CR-2026-0110'), c('CR-2026-0233')],
      recommendation: 'Maintain active surveillance and prioritise financial-crime cell involvement given the deposit pattern flagged in CR-2026-0233.',
      confidence: 90,
      sources: ['SCRB suspect database', 'FIR CR-2026-0098', 'FIR CR-2026-0110', 'FIR CR-2026-0233'],
    }),
  },
]

const fallbackPool = [
  suspects[0], suspects[1], suspects[2],
]

function genericResponse(query: string): InvestigationResponse {
  return {
    title: 'Investigation Query — General Analysis',
    summary: `Cross-referencing "${query}" against the SCRB case index returns a moderate-confidence pattern involving ${firCases.length} related records across ${new Set(firCases.map((f) => f.district)).size} districts. Below is a consolidated intelligence brief based on the closest matching records.`,
    keyFindings: [
      `${firCases.filter((f) => f.status === 'Active').length} active cases currently match related indicators in the query.`,
      `${gangs.filter((g) => g.status === 'Active').length} organised groups remain classified as active statewide.`,
      `${suspects.filter((s2) => s2.status === 'Wanted').length} individuals in the referenced pattern carry outstanding "Wanted" status.`,
      'Recommend narrowing the query by district, case type, or suspect name for a higher-confidence brief.',
    ],
    stats: [
      { label: 'Matched records', value: String(firCases.length), trend: 'flat' },
      { label: 'Districts touched', value: String(new Set(firCases.map((f) => f.district)).size), trend: 'flat' },
      { label: 'Avg. confidence', value: '72%', trend: 'flat' },
    ],
    suspectRefs: fallbackPool.map((sp) => ({ id: sp.id, name: sp.name, riskScore: sp.riskScore, status: sp.status })),
    caseRefs: firCases.slice(0, 2).map((f) => ({ id: f.id, title: f.title, status: f.status })),
    recommendation: 'Refine the query with a specific district, FIR number, or suspect name to generate a higher-confidence targeted brief.',
    confidence: 72,
    sources: ['SCRB case index', 'Suspect database (partial match)'],
  }
}

export function getInvestigationResponse(query: string): InvestigationResponse {
  for (const r of responses) {
    if (r.match.test(query)) return r.build()
  }
  return genericResponse(query)
}

export const suggestedQuestions = [
  'Who are the repeat offenders in Mysuru?',
  'Show crime hotspots in Bengaluru during the last 30 days.',
  'Find all cases linked to suspect Ravi Kumar.',
  'Which gangs are active in Shivamogga?',
  'Show theft trends by district.',
  'Predict likely crime hotspot for next week.',
  'Generate a summary of FIR CR-2026-0142.',
  'List officers working on robbery investigations.',
  'Find suspects connected through phone numbers.',
  'Explain why this suspect is considered high risk.',
]

export const quickExamples = [
  'Find all robbery cases in Bengaluru',
  'Show repeat offenders',
  'Which police station has highest crime rate?',
  'Predict next hotspot',
  'Summarize FIR 2026-4587',
  'Generate investigation report',
]

void officers
