// All content is taken from "FrostByte Business Survival Challenge.pptx".
// The incident mitigation mappings are the game's scoring rules (the slides
// leave these to the teacher's judgement) and can be tuned here.

export const ROUND1_BUDGET = 25000;
export const ROUND3_BUDGET = 10000;
export const STARTING_POINTS = 100;
export const BONUS_POINTS = 5;
export const MIN_WORDS_FOR_STRONG = 15;
export const EXCEPTIONAL_WORDS = 30;

export const BUSINESS_FUNCTIONS = [
  'Sales & bookings',
  'Customer service',
  'Finance',
  'Operations',
  'Human resources',
  'Marketing',
  'IT & security',
];

export const ROLES = [
  { id: 'it', title: 'IT manager', focus: 'Reliability and infrastructure', badge: 'IT' },
  { id: 'security', title: 'Security specialist', focus: 'Threats and controls', badge: 'SEC' },
  { id: 'finance', title: 'Finance manager', focus: 'Budget and value', badge: 'FIN' },
  { id: 'ops', title: 'Operations manager', focus: 'Customers and staff', badge: 'OPS' },
];

export const STARTER_BUSINESSES = [
  {
    id: 'airport',
    name: 'Airport',
    examples: [
      'Check-in and boarding passes cannot be issued',
      'Baggage handling and tracking stops',
      'Flight schedules and air-traffic data are unavailable',
      'Security screening queues build up',
    ],
  },
  {
    id: 'supermarket',
    name: 'Supermarket',
    examples: [
      'Tills and card payments stop working',
      'Stock ordering and deliveries are disrupted',
      'Online orders cannot be fulfilled',
      'Chilled food monitoring fails, risking waste',
    ],
  },
  {
    id: 'hospital',
    name: 'Hospital',
    examples: [
      'Patient records and test results are unavailable',
      'Appointments and operations are cancelled',
      'Prescriptions cannot be checked or issued',
      'Staff rotas and communications break down',
    ],
  },
  {
    id: 'retailer',
    name: 'Online retailer',
    examples: [
      'The website is down, so there are no sales',
      'Orders already placed cannot be dispatched',
      'Customer service cannot see order history',
      'Customers move to competitors',
    ],
  },
];

export const CATALOGUE = [
  {
    id: 'booking',
    name: 'Cloud booking system',
    cost: 4500,
    functions: ['Sales & bookings', 'Customer service'],
    blurb: 'Online bookings hosted in the cloud, scaling up with demand and available from anywhere.',
  },
  {
    id: 'firewall',
    name: 'Enterprise firewall',
    cost: 3500,
    functions: ['IT & security'],
    blurb: 'Filters network traffic and blocks known attacks before they reach internal systems.',
  },
  {
    id: 'laptops',
    name: 'Staff laptops',
    cost: 6000,
    functions: ['Operations', 'Human resources'],
    blurb: 'Replaces slow, ageing machines so staff can work faster and more reliably.',
  },
  {
    id: 'backups',
    name: 'Automated cloud backups',
    cost: 2500,
    functions: ['IT & security', 'Operations'],
    blurb: 'Regular off-site copies of business data that can be restored after loss or attack.',
  },
  {
    id: 'crm',
    name: 'Customer relationship management',
    cost: 3000,
    functions: ['Marketing', 'Customer service', 'Sales & bookings'],
    blurb: 'Tracks customers, memberships and communications to improve loyalty and targeting.',
  },
  {
    id: 'training',
    name: 'Security awareness training',
    cost: 1500,
    functions: ['Human resources', 'IT & security'],
    blurb: 'Teaches all 80 staff to spot phishing, scams and unsafe behaviour.',
  },
  {
    id: 'network',
    name: 'Network infrastructure upgrade',
    cost: 5000,
    functions: ['Operations', 'IT & security'],
    blurb: 'New switches, cabling and Wi-Fi with redundancy, so there are fewer outages.',
  },
  {
    id: 'payments',
    name: 'Digital payment system',
    cost: 2500,
    functions: ['Finance', 'Sales & bookings'],
    blurb: 'Modern card, contactless and mobile payments for the café and hire desk, with offline mode.',
  },
  {
    id: 'helpdesk',
    name: 'IT helpdesk system',
    cost: 2000,
    functions: ['IT & security', 'Operations'],
    blurb: 'Logs, prioritises and tracks IT issues so problems are fixed quickly.',
  },
  {
    id: 'mfa',
    name: 'Multi-factor authentication',
    cost: 1000,
    functions: ['IT & security'],
    blurb: 'Requires a second factor to log in, so stolen passwords alone are useless.',
  },
  {
    id: 'analytics',
    name: 'Business analytics software',
    cost: 3000,
    functions: ['Finance', 'Marketing', 'Operations'],
    blurb: 'Dashboards and reports on sales, attendance and trends to support decisions.',
  },
  {
    id: 'dr',
    name: 'Disaster recovery solution',
    cost: 4000,
    functions: ['IT & security', 'Operations'],
    blurb: 'A tested plan and standby systems to get the business running again after a major failure.',
  },
];

// full: list of combinations. Deploying every item in ANY one combination gives full mitigation.
// partial: deploying any one of these (without a full combination) gives partial mitigation.
export const INCIDENTS = [
  {
    id: 'ransomware',
    number: 1,
    name: 'Ransomware',
    description: 'Booking records become inaccessible.',
    loss: 20,
    question: 'How do you restore operations and protect revenue?',
    full: [['backups'], ['dr']],
    partial: ['firewall', 'training', 'booking'],
    feedback:
      'Off-site backups or a disaster recovery plan let FrostByte restore booking data without paying a ransom. A firewall and trained staff reduce the chance of infection in the first place.',
  },
  {
    id: 'phishing',
    number: 2,
    name: 'Phishing',
    description: 'An employee submits credentials to a fraudulent website.',
    loss: 15,
    question: 'How do you limit account compromise and business damage?',
    full: [['mfa']],
    partial: ['training', 'helpdesk', 'firewall'],
    feedback:
      'Multi-factor authentication means the stolen password alone cannot be used. Training helps staff spot and report phishing quickly, and a helpdesk speeds up password resets.',
  },
  {
    id: 'network',
    number: 3,
    name: 'Network failure',
    description: 'Check-in and internal systems stop working.',
    loss: 20,
    question: 'Which functions suffer and how can downtime be reduced?',
    full: [['network']],
    partial: ['dr', 'helpdesk', 'booking'],
    feedback:
      'An upgraded, resilient network prevents the outage. Disaster recovery and a helpdesk shorten downtime, and a cloud booking system keeps online sales running even when the site network is down.',
  },
  {
    id: 'payment',
    number: 4,
    name: 'Payment outage',
    description: 'The café and hire desk cannot process card payments.',
    loss: 15,
    question: 'How can you minimise lost sales?',
    full: [['payments']],
    partial: ['network', 'dr', 'booking'],
    feedback:
      'A modern digital payment system with offline and mobile options keeps taking money. A reliable network and pre-paid online bookings reduce the sales lost at the desk.',
  },
  {
    id: 'breach',
    number: 5,
    name: 'Customer data breach',
    description: 'Sensitive customer information has been exposed.',
    loss: 25,
    question: 'What are the legal and reputational implications?',
    full: [
      ['firewall', 'mfa'],
      ['firewall', 'training'],
    ],
    partial: ['firewall', 'mfa', 'training', 'dr'],
    feedback:
      'Under UK GDPR the breach may need reporting to the ICO within 72 hours, with possible fines and lost customer trust. Layered controls (a firewall plus MFA or trained staff) give defence in depth.',
  },
  {
    id: 'surge',
    number: 6,
    name: 'Christmas booking surge',
    description: 'Bookings triple unexpectedly.',
    loss: 15,
    question: 'How can scalability create competitive advantage?',
    full: [['booking']],
    partial: ['payments', 'network', 'analytics'],
    feedback:
      'A cloud booking system scales automatically, so FrostByte captures the extra revenue while rivals’ systems crash. Fast payments, a strong network and demand forecasting all help.',
  },
  {
    id: 'backlog',
    number: 7,
    name: 'Support backlog',
    description: 'Staff cannot work due to unresolved IT issues.',
    loss: 10,
    question: 'How does support improve productivity?',
    full: [['helpdesk']],
    partial: ['laptops', 'training'],
    feedback:
      'A helpdesk system logs and prioritises issues so they are fixed in order of business impact. New laptops and trained staff mean fewer issues are raised in the first place.',
  },
  {
    id: 'competitor',
    number: 8,
    name: 'New competitor',
    description: 'A rival centre is attracting existing customers.',
    loss: 15,
    question: 'How can technology improve retention?',
    full: [['crm']],
    partial: ['analytics', 'booking', 'payments'],
    feedback:
      'CRM supports personalised offers and loyalty rewards that keep members coming back. Analytics shows who is leaving and why, and a smooth booking and payment experience reduces friction.',
  },
];

export const TRANSFORMATION = [
  {
    id: 'ai',
    name: 'AI customer support',
    cost: 4000,
    blurb: 'A 24/7 chatbot that answers booking, opening hours and membership questions.',
    kpis: [
      { name: 'Average first response time', baseline: '4 hours', target: 'Under 1 minute', method: 'Chat and email system timestamps' },
      { name: 'Queries resolved without staff', baseline: '0%', target: '60%', method: 'Chatbot resolution reports' },
    ],
  },
  {
    id: 'app',
    name: 'Mobile application',
    cost: 6000,
    blurb: 'Book sessions, manage memberships, get offers and receive notifications on the go.',
    kpis: [
      { name: 'Booking conversion rate', baseline: '3%', target: '6%', method: 'App and web analytics' },
      { name: 'Customer retention (repeat visits)', baseline: '40%', target: '55%', method: 'Membership and booking records' },
    ],
  },
  {
    id: 'kiosks',
    name: 'Self-service kiosks',
    cost: 5000,
    blurb: 'Customers check in, collect hire equipment tickets and pay without queuing at reception.',
    kpis: [
      { name: 'Average check-in time', baseline: '8 minutes', target: '4 minutes', method: 'Kiosk transaction logs compared with timed samples' },
      { name: 'Reception staff hours per week', baseline: '120 hours', target: '90 hours', method: 'Staff rota records' },
    ],
  },
  {
    id: 'monitoring',
    name: 'Smart security monitoring',
    cost: 3000,
    blurb: 'Automated monitoring that detects suspicious network and system activity in real time.',
    kpis: [
      { name: 'Average time to detect an incident', baseline: '3 days', target: 'Under 1 hour', method: 'Security alert and incident logs' },
      { name: 'Unplanned downtime per month', baseline: '10 hours', target: '2 hours', method: 'Helpdesk and system uptime reports' },
    ],
  },
  {
    id: 'predictive',
    name: 'Predictive analytics',
    cost: 4000,
    blurb: 'Forecasts busy periods so staffing, stock and pricing match demand.',
    kpis: [
      { name: 'Staff cost per visitor', baseline: '£6.00', target: '£5.00', method: 'Payroll divided by visitor numbers' },
      { name: 'Café food waste', baseline: '15%', target: '5%', method: 'Stock and waste records' },
    ],
  },
  {
    id: 'wristbands',
    name: 'Smart access wristbands',
    cost: 3500,
    blurb: 'RFID wristbands for entry, lockers and cashless café and hire purchases.',
    kpis: [
      { name: 'Entry queue time', baseline: '10 minutes', target: '2 minutes', method: 'Gate entry timestamps' },
      { name: 'Average spend per visitor', baseline: '£8', target: '£11', method: 'Point-of-sale reports' },
    ],
  },
];

export const KPI_EXAMPLES = [
  'Average check-in time',
  'Booking conversion rate',
  'Downtime',
  'Customer retention',
];

export const SCORECARD = [
  { id: 'needs', label: 'Business needs' },
  { id: 'financial', label: 'Financial decisions' },
  { id: 'security', label: 'Security and risk management' },
  { id: 'value', label: 'Digital value' },
  { id: 'justification', label: 'Quality of justification' },
];

export const EXIT_TICKET = [
  {
    id: 'q1',
    question: 'Identify two ways digital technology adds value to a business.',
    marks: 2,
    guidance: '1 mark per valid benefit: productivity, lower costs, improved customer experience or revenue.',
  },
  {
    id: 'q2',
    question: 'Explain one financial impact of a network failure.',
    marks: 2,
    guidance: '1 mark for impact + 1 for explanation: lost revenue because customers cannot pay.',
  },
  {
    id: 'q3',
    question: 'Explain two benefits of cloud-based backups to FrostByte Adventures.',
    marks: 4,
    guidance:
      '2 marks per developed benefit: restoration reduces downtime; off-site copies reduce permanent data loss after physical damage.',
  },
];

// Stages of the session, with the timings from the slides.
export const STAGES = [
  { id: 'title', label: 'Welcome', time: '' },
  { id: 'starter', label: 'Starter', time: '00–10 min' },
  { id: 'brief', label: 'Client brief', time: '10–15 min' },
  { id: 'team', label: 'Team setup', time: '10–15 min' },
  { id: 'round1', label: 'Round 1: Invest', time: '15–30 min' },
  { id: 'round2', label: 'Round 2: Disasters', time: '30–45 min' },
  { id: 'round3', label: 'Round 3: Transform', time: '45–60 min' },
  { id: 'pitch', label: 'Pitch', time: '60–70 min' },
  { id: 'scorecard', label: 'Scorecard', time: '60–70 min' },
  { id: 'exit', label: 'Exit ticket', time: '70–75 min' },
  { id: 'final', label: 'Results', time: '70–75 min' },
];

/**
 * Format a whole number of pounds, e.g. 25000 -> "£25,000".
 * @param {number} n - Amount in pounds.
 * @returns {string}
 */
export const formatMoney = (n) => '£' + n.toLocaleString('en-GB');

/**
 * Count the words in a piece of text.
 * @param {string} s - Text to count.
 * @returns {number}
 */
export const wordCount = (s) => (s || '').trim().split(/\s+/).filter(Boolean).length;
