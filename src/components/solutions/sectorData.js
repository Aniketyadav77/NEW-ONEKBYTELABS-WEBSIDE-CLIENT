/**
 * sectorData.js
 * Central data store for all 6 OnekBytes solution sectors.
 * All detail pages import from here.
 */

export const sectors = [
  {
    id: 'jewellery-retail',
    slug: '/solutions/jewellery-retail',
    accent: '#F59E0B',
    accentDark: '#B45309',
    accentRgb: '245,158,11',
    name: 'Jewellery Retail',
    descriptor: 'High-Value Asset Protection',
    number: '01',
    icon: 'gem',
    problem: 'Jewellery stores face constant theft risk from customers and staff — with cameras that record but never alert.',
    chips: ['Theft Detection', 'Staff Monitoring', 'Customer Tracking'],

    // Hero
    heroH1: ['Every gram of gold in your store,', 'watched by intelligence', 'that never blinks.'],
    heroProblem: 'Jewellery stores are among the highest-risk retail environments in India. Shoplifting, staff pilferage, and armed robbery cost the industry billions annually — while cameras watch silently and do nothing until after the incident.',
    heroSolution: 'OnekBytes connects to your existing store cameras and adds real-time threat detection, staff movement tracking, and instant alerts — giving you eyes that understand what they are seeing.',
    heroStat: 'All staff tracked · 0 anomalies',
    heroStatCameras: '6 cameras processing',
    heroImage: 'https://images.unsplash.com/photo-1584307168935-2c47ffb5c4d8?w=900&q=80',
    heroVideo: '/jewellery_shop_video.mp4',

    // Challenge section
    challengeVideo: '/jewellery_theft_video.mp4',
    challengeHeading: 'Your cameras watch. They do not understand what they see.',
    challengeP1: 'Security guards cannot watch every display simultaneously. A skilled shoplifter knows this — they study guard patterns before acting, exploiting the gaps that no human can cover.',
    challengeP2: 'Staff pilferage is the largest source of inventory shrinkage in retail jewellery — and the hardest to prove without continuous, intelligent monitoring of every interaction with high-value stock.',
    challengeP3: 'Installing new AI cameras means shutting down displays, rewiring your entire store, and spending lakhs on hardware that requires cloud subscriptions and ongoing maintenance contracts.',
    beforeItems: [
      'Staff movements near stock go untracked',
      'Shoplifters study guard patterns before acting',
      'Robbery alerts reach police after incident ends',
      'No record of which staff handled which items',
      'No after-hours perimeter monitoring',
    ],
    afterItems: [
      'Every staff member tracked throughout shift',
      'Suspicious loitering detected in real time',
      'Armed threat alert sent in under 3 seconds',
      'Complete staff activity log per day',
      'Unauthorized after-hours entry alerts',
    ],

    // Steps
    steps: [
      {
        icon: 'plug',
        num: '01',
        title: 'Connect to your store cameras',
        desc: 'Our team connects the OnekBytes edge device to your existing CCTV — no rewiring, no downtime, no disruption to your display setup.',
      },
      {
        icon: 'map',
        num: '02',
        title: 'AI learns your store layout',
        desc: 'The system maps your display areas, staff zones, entry/exit points, and restricted areas — automatically.',
      },
      {
        icon: 'eye',
        num: '03',
        title: 'Real-time tracking begins',
        desc: 'Every person in your store is tracked — staff, customers, and visitors — with instant anomaly alerts to your phone.',
      },
      {
        icon: 'bell',
        num: '04',
        title: 'You receive alerts and daily reports',
        desc: 'Armed threat alerts in seconds. Staff activity logs. Daily summary reports sent directly to your phone.',
      },
    ],

    // Features
    features: [
      {
        icon: 'shield-alert',
        title: 'Armed Threat Detection',
        desc: 'Identifies weapons, aggressive postures, and suspicious objects in real time. Sends instant alert to owner and security in under 3 seconds.',
      },
      {
        icon: 'users',
        title: 'Staff Activity Monitoring',
        desc: 'Tracks which staff member is where, for how long, and when near stock areas. Complete shift-by-shift activity logs.',
      },
      {
        icon: 'scan-eye',
        title: 'Suspicious Customer Tracking',
        desc: 'Detects loitering near high-value display cases, erratic movement patterns, and unusual interest in specific stock areas.',
      },
      {
        icon: 'moon',
        title: 'After-Hours Intrusion Detection',
        desc: 'Monitors your premises 24/7. Any movement after closing sends immediate alert with snapshot to registered contacts.',
      },
      {
        icon: 'camera',
        title: 'Theft Incident Documentation',
        desc: 'Every incident automatically captures a timestamped video clip and face snapshot for police filing and insurance claims.',
      },
      {
        icon: 'bar-chart-2',
        title: 'Daily Intelligence Report',
        desc: 'End-of-day summary: staff attendance, customer count, any alerts triggered, and a full activity timeline.',
      },
    ],

    // Use cases
    useCases: [
      {
        icon: 'shield-alert',
        title: 'Armed robbery attempt',
        scenario: 'Person enters with concealed weapon',
        response: 'Detects threat object, sends silent alert to owner phone within 3 seconds of weapon detection',
        result: 'Police notified before robber reaches counter',
      },
      {
        icon: 'user-check',
        title: 'Staff handling stock alone',
        scenario: 'Staff member handles high-value items without supervision after hours',
        response: 'Flags event, records timestamped activity log with face identification',
        result: 'Full audit trail for accountability',
      },
      {
        icon: 'eye',
        title: 'Customer loitering near display',
        scenario: 'Person stands near diamond display for unusual duration with suspicious movement',
        response: 'Alerts nearest staff member in real time',
        result: 'Staff approaches before incident occurs',
      },
      {
        icon: 'moon',
        title: 'After-hours entry',
        scenario: 'Motion detected in store after closing time',
        response: 'Immediate alert to owner with live snapshot and camera feed access',
        result: 'Police can be called while intruder is present',
      },
    ],

    // Image gallery
    galleryImages: [
      { url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80', caption: 'AI tracking customer movement near high-value display cases' },
      { url: 'https://images.unsplash.com/photo-1573408301185-9519f94958d3?w=600&q=80', caption: 'Real-time staff activity monitoring in progress' },
      { url: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80', caption: 'Anomaly dashboard showing zero threats detected' },
      { url: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=500&q=80', caption: 'Night mode: perimeter monitoring active after store close' },
      { url: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80', caption: 'OnekBytes edge device connected to store NVR' },
    ],

    ctaHeadline: 'Protect every gram. Automate your store\'s intelligence today.',
  },

  {
    id: 'education',
    slug: '/solutions/education',
    accent: '#6C47FF',
    accentDark: '#3B1FA8',
    accentRgb: '108,71,255',
    name: 'Colleges & Universities',
    descriptor: 'Campus-Wide Intelligence',
    number: '02',
    icon: 'graduation-cap',
    problem: 'Large campuses have hundreds of cameras and no capacity to monitor them all — incidents go undetected until too late.',
    chips: ['Campus Surveillance', 'Attendance Tracking', 'Anomaly Detection'],

    heroH1: ['A campus of thousands,', 'monitored with the', 'intelligence of one.'],
    heroProblem: 'Large educational campuses have cameras everywhere but oversight nowhere. Hundreds of entry points, thousands of students, and a security team too small to watch it all — incidents happen in blind spots that no human can cover.',
    heroSolution: 'OnekBytes gives your campus a persistent, intelligent eye across every camera — tracking attendance, detecting incidents, and alerting security before situations escalate.',
    heroStat: '847 students on campus · 3 cameras flagged activity',
    heroStatCameras: '148 cameras processing',
    heroImage: '/collage_image.png',

    challengeHeading: 'Your campus has cameras. It does not have intelligence.',
    challengeP1: 'A security team of 10 cannot meaningfully monitor 200 cameras. Incidents happen in real time — theft, harassment, unauthorized access — and are discovered only hours later when reviewing footage.',
    challengeP2: 'Manual attendance registers are falsified, skipped, and lost. There is no reliable way to know who is on campus, who left early, or who has not returned to the hostel at curfew.',
    challengeP3: 'New AI camera systems require replacing existing infrastructure at a cost of crores — and still require active monitoring. OnekBytes adds intelligence to what you already have.',
    beforeItems: [
      'Security team cannot watch all cameras at once',
      'Student attendance relies on manual registers',
      'Unknown visitors enter campus undetected',
      'Hostel curfew violations go unreported',
      'Incidents discovered hours after they occur',
    ],
    afterItems: [
      'Automated attendance logged at every gate entry',
      'Unknown persons flagged and alerted in real time',
      'Hostel curfew alerts sent to wardens automatically',
      'Restricted area access detected immediately',
      'Security responds to incidents as they happen',
    ],

    steps: [
      { icon: 'network', num: '01', title: 'Map your campus camera network', desc: 'We survey your existing infrastructure and connect all cameras to the OnekBytes system — no new hardware, no disruption.' },
      { icon: 'user-plus', num: '02', title: 'Enroll students and staff', desc: 'Faces enrolled via our web dashboard — no new ID cards, no hardware tokens, no dedicated enrollment sessions.' },
      { icon: 'clipboard-check', num: '03', title: 'Automated attendance begins', desc: 'Entry gates log attendance automatically. Late arrivals and absences flagged and notified instantly.' },
      { icon: 'bell', num: '04', title: 'Real-time campus monitoring', desc: 'Security incidents, unauthorized access, and anomalies trigger instant alerts to the right person.' },
    ],

    features: [
      { icon: 'clipboard-list', title: 'Automated Student Attendance', desc: 'Gate cameras log attendance as students enter. Late arrivals and absences sent to wardens and parents automatically.' },
      { icon: 'shield', title: 'Campus Perimeter Monitoring', desc: 'All entry and exit points monitored 24/7. Unauthorized access after hours triggers immediate alert to security and administration.' },
      { icon: 'user-x', title: 'Unknown Person Detection', desc: 'Any face not enrolled in the system flagged as unknown and alerted to security with real-time snapshot and location.' },
      { icon: 'moon', title: 'Hostel Curfew Monitoring', desc: 'Tracks student return times against configured curfew. Alerts wardens for late returns and missing students.' },
      { icon: 'alert-triangle', title: 'Incident and Anomaly Detection', desc: 'Detects unusual crowding, aggressive movement, or restricted area access — sends alerts before situations escalate.' },
      { icon: 'layout-dashboard', title: 'Administration Dashboard', desc: 'Principal and warden get daily attendance reports, incident summaries, and student movement analytics across all campus areas.' },
    ],

    useCases: [
      { icon: 'moon', title: 'Student curfew violation', scenario: 'Student not returned to hostel by 10 PM', response: 'Alert to warden and parent with last known location and exit timestamp', result: 'Immediate welfare check possible' },
      { icon: 'user-x', title: 'Unknown person on campus', scenario: 'Unrecognized face enters campus gate', response: 'Instant alert to security guard with face photo and current camera location', result: 'Security intercepts before going deep into campus' },
      { icon: 'lock', title: 'Restricted area after hours', scenario: 'Movement detected in laboratory or admin block after closing time', response: 'Alert to security with live view of the camera', result: 'Response before theft or damage occurs' },
      { icon: 'clipboard-check', title: 'Mass attendance reporting', scenario: 'Morning assembly or class attendance needed', response: 'Automated roll call from gate cameras with no manual input', result: 'Attendance reports generated without manual registers' },
    ],

    galleryImages: [
      { url: '/collage_image.png', caption: 'Automated attendance logging at campus entry gate' },
      { url: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&q=80', caption: 'Unknown person detection alert triggered at north gate' },
      { url: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=600&q=80', caption: 'Security operations dashboard: 847 students tracked' },
      { url: 'https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=500&q=80', caption: 'Hostel entry monitoring — late return alert active' },
      { url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80', caption: 'Edge device installed on existing campus NVR system' },
    ],

    ctaHeadline: 'Give your campus the intelligence it has always needed.',
  },

  {
    id: 'government',
    slug: '/solutions/government',
    accent: '#3B82F6',
    accentDark: '#1D4ED8',
    accentRgb: '59,130,246',
    name: 'Government Offices',
    descriptor: 'Workforce Intelligence',
    number: '03',
    icon: 'landmark',
    problem: 'Government facilities lack real-time insight into employee presence, activity, and compliance across large premises.',
    chips: ['Employee Attendance', 'Activity Monitoring', 'Efficiency Tracking'],

    heroH1: ['Public resources.', 'Public accountability.', 'AI-powered visibility.'],
    heroProblem: 'Government offices manage large workforces across sprawling premises — with no reliable way to track employee presence, monitor activity, or detect security anomalies in real time.',
    heroSolution: 'OnekBytes installs on your existing cameras and delivers automated attendance, workforce activity monitoring, and premises security — giving administration complete real-time visibility.',
    heroStat: '312 employees tracked today · Attendance: 94%',
    heroStatCameras: '42 cameras processing',
    heroImage: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=900&q=80',

    challengeHeading: 'You cannot improve what you cannot see.',
    challengeP1: 'Traditional biometric attendance systems are expensive to maintain, easy to spoof, and provide no insight into what happens after entry. An employee can badge in and disappear for hours without accountability.',
    challengeP2: 'Large government premises have dozens of sections, multiple floors, and access-controlled areas that physical security cannot meaningfully monitor across an entire working day.',
    challengeP3: 'Existing CCTV systems record everything but generate no actionable insights. Reviewing footage manually is time-intensive and typically only happens after an incident has already occurred.',
    beforeItems: [
      'No reliable way to verify actual employee presence',
      'Biometric machines are expensive and easily spoofed',
      'Restricted area access violations go undetected',
      'After-hours intrusions discovered only next morning',
      'No audit trail for contractor and visitor activity',
    ],
    afterItems: [
      'Employee attendance automated from existing cameras',
      'Working hours and desk presence accurately tracked',
      'Restricted area access alerts sent in real time',
      'After-hours intrusion detected and escalated immediately',
      'Full contractor and visitor movement logs generated daily',
    ],

    steps: [
      { icon: 'plug', num: '01', title: 'Install on existing office cameras', desc: 'The OnekBytes edge device connects to your existing CCTV network — no new cameras, no infrastructure changes.' },
      { icon: 'user-plus', num: '02', title: 'Enroll all employees and contractors', desc: 'Staff enrolled via the web dashboard. Temporary contractors and visitors handled with separate access profiles.' },
      { icon: 'activity', num: '03', title: 'Automated attendance and activity tracking begins', desc: 'Every enrolled person tracked through the premises. Entry, exit, and area presence logged automatically.' },
      { icon: 'file-text', num: '04', title: 'Administration receives daily intelligence reports', desc: 'Attendance summaries, incident logs, and compliance reports generated and delivered automatically.' },
    ],

    features: [
      { icon: 'clipboard-check', title: 'Employee Attendance Automation', desc: 'Tracks entry and exit of every enrolled employee. Daily attendance report generated automatically — no biometric machine needed.' },
      { icon: 'activity', title: 'Working Hours Monitoring', desc: 'Logs actual time spent at workstations versus entry/exit times. Identifies extended absences from desk during office hours.' },
      { icon: 'user-check', title: 'Contractor and Visitor Tracking', desc: 'Temporary workers and visitors tracked throughout premises. Unauthorized access to sensitive areas flagged immediately.' },
      { icon: 'shield', title: 'Premises Security 24/7', desc: 'After-hours monitoring of all office areas. Unauthorized entry and movement detected and alerted to security personnel.' },
      { icon: 'alert-triangle', title: 'Anomaly and Incident Detection', desc: 'Unusual gatherings, aggressive behavior, or security breaches detected in real time with instant escalation to appropriate authority.' },
      { icon: 'file-bar-chart', title: 'Compliance and Audit Reports', desc: 'Monthly attendance records, incident logs, and activity summaries — exportable for HR, audit, and compliance reporting.' },
    ],

    useCases: [
      { icon: 'user-x', title: 'Employee ghost attendance', scenario: 'Employee marked present but not on premises', response: 'Entry/exit mismatch flagged automatically in the daily attendance report', result: 'Accurate attendance without biometric machines' },
      { icon: 'lock', title: 'Unauthorized access to file room', scenario: 'Person enters restricted area without clearance', response: 'Instant alert to security officer with face snapshot and location', result: 'Breach documented and responded to in real time' },
      { icon: 'moon', title: 'Premises after-hours intrusion', scenario: 'Movement in office after working hours', response: 'Alert to duty security with live feed access from any device', result: 'Real-time response to potential security breach' },
      { icon: 'clock', title: 'Extended absence during work hours', scenario: 'Employee absent from designated area for unusual duration', response: 'Logged in activity report for supervisor review', result: 'Accountability without invasive surveillance' },
    ],

    galleryImages: [
      { url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80', caption: 'Employee attendance automated from corridor cameras' },
      { url: 'https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=600&q=80', caption: 'Activity monitoring dashboard: 312 employees tracked today' },
      { url: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80', caption: 'Restricted area access alert: file room entry detected' },
      { url: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=500&q=80', caption: 'Government building perimeter — after-hours monitoring active' },
      { url: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&q=80', caption: 'OnekBytes connected to existing government office NVR' },
    ],

    ctaHeadline: 'Public accountability starts with real visibility. Deploy OnekBytes today.',
  },

  {
    id: 'banking',
    slug: '/solutions/banking',
    accent: '#10B981',
    accentDark: '#065F46',
    accentRgb: '16,185,129',
    name: 'Banks & ATMs',
    descriptor: 'Financial Security Intelligence',
    number: '04',
    icon: 'building-2',
    problem: 'Banks and ATMs face armed threats, suspicious behavior, and security anomalies that current cameras cannot identify in real time.',
    chips: ['Threat Detection', 'ATM Monitoring', 'Suspicious Behavior'],

    heroH1: ['Every transaction protected.', 'Every threat detected before', 'it becomes an incident.'],
    heroProblem: 'Banks and ATMs are prime targets for robbery, fraud, and vandalism. Existing cameras record incidents — they do not prevent them. By the time a guard reacts, the threat has already materialized.',
    heroSolution: 'OnekBytes connects to your bank branch and ATM cameras and delivers real-time threat detection, suspicious behavior analysis, and instant alerts — before any incident can escalate.',
    heroStat: '4 branches active · 0 threats detected today',
    heroStatCameras: '24 cameras processing',
    heroImage: '/bank_image.png',

    challengeHeading: 'Your bank cameras see everything. They understand nothing.',
    challengeP1: 'A security guard watching 16 camera feeds simultaneously cannot detect the subtle behavioral signals that precede a robbery — the loitering, the exit surveying, the nervous hands. AI can.',
    challengeP2: 'ATM skimming devices are installed in minutes, often at night or in low-traffic hours. By the time they are discovered, hundreds of customer card details have already been stolen.',
    challengeP3: 'Existing camera systems are reactive — they provide evidence after an incident. OnekBytes makes your security infrastructure proactive, detecting threats before they become crimes.',
    beforeItems: [
      'Guards cannot detect pre-robbery behavioral signals',
      'ATM tampering discovered only after customer complaints',
      'Suspicious loitering goes unreported to branch manager',
      'After-hours vault area has no intelligent monitoring',
      'Multi-branch monitoring requires multiple control rooms',
    ],
    afterItems: [
      'Armed threat detected and alerted in under 3 seconds',
      'ATM vestibule tampering flagged the moment it begins',
      'Loitering patterns trigger automatic security alert',
      'After-hours vault monitoring with instant escalation',
      'All branches monitored from single unified dashboard',
    ],

    steps: [
      { icon: 'plug', num: '01', title: 'Connect to all branch and ATM cameras', desc: 'The OnekBytes edge device integrates with your existing branch and ATM camera network — no downtime, no rewiring.' },
      { icon: 'settings', num: '02', title: 'Configure threat profiles for your environment', desc: 'We configure detection parameters specific to your branch layout, ATM locations, and security requirements.' },
      { icon: 'eye', num: '03', title: 'Real-time monitoring begins across all locations', desc: 'Every branch and ATM monitored simultaneously. Behavioral analysis running on every camera feed in real time.' },
      { icon: 'bell', num: '04', title: 'Instant alerts to security and branch manager', desc: 'Threat detections route to the right person — guard, branch manager, or centralized security — in seconds.' },
    ],

    features: [
      { icon: 'shield-alert', title: 'Armed Threat Detection', desc: 'Identifies weapons, aggressive postures, and armed individuals the moment they enter branch premises. Alert sent in under 3 seconds.' },
      { icon: 'scan-eye', title: 'Suspicious Behavior Analysis', desc: 'Detects loitering near ATMs, unusual bag handling, people surveying exits, and patterns consistent with robbery preparation.' },
      { icon: 'credit-card', title: 'ATM Skimming and Vandalism Detection', desc: 'Monitors ATM vestibules 24/7. Detects tampering attempts, device attachment, and after-hours suspicious activity.' },
      { icon: 'users', title: 'Queue and Crowd Monitoring', desc: 'Detects unusual crowding, altercations, or distress at teller counters and flags for immediate security response.' },
      { icon: 'moon', title: 'After-Hours Vault Area Monitoring', desc: 'Continuous monitoring of vault corridors and back-office areas after closing. Any movement triggers instant alert.' },
      { icon: 'layout-dashboard', title: 'Multi-Branch Unified Dashboard', desc: 'Monitor all your branches and ATMs from a single dashboard. Location-wise alerts, incident logs, and daily security reports.' },
    ],

    useCases: [
      { icon: 'shield-alert', title: 'Armed robbery attempt', scenario: 'Individual enters branch with concealed weapon', response: 'Silent alert to security and police within 3 seconds of weapon detection', result: 'Response before robber reaches teller counter' },
      { icon: 'credit-card', title: 'ATM skimming device installation', scenario: 'Person tampers with ATM card slot at night', response: 'Detects physical manipulation, alerts branch manager immediately', result: 'Device removed before customer data stolen' },
      { icon: 'eye', title: 'Suspicious pre-robbery surveillance', scenario: 'Person surveys branch exits and cameras multiple times over 30 minutes', response: 'Flags loitering pattern, alerts security for interception', result: 'Potential robbery prevented before planning completes' },
      { icon: 'moon', title: 'After-hours movement in branch', scenario: 'Motion detected in branch after closing', response: 'Immediate alert to security with live feed access from any device', result: 'Police notified while suspect is still on premises' },
    ],

    galleryImages: [
      { url: '/bank_image.png', caption: 'Branch threat detection: suspicious behavior flagged at entrance' },
      { url: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=600&q=80', caption: 'ATM vestibule monitoring: tamper detection active 24/7' },
      { url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80', caption: 'Multi-branch security dashboard: all locations nominal' },
      { url: 'https://images.unsplash.com/photo-1559526324-593bc073d938?w=500&q=80', caption: 'Night mode ATM surveillance — low-light detection enabled' },
      { url: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80', caption: 'OnekBytes edge device installed in branch server room' },
    ],

    ctaHeadline: 'Every rupee protected. Every threat detected. Deploy OnekBytes across your branches.',
  },

  {
    id: 'public-safety',
    slug: '/solutions/public-safety',
    accent: '#EF4444',
    accentDark: '#991B1B',
    accentRgb: '239,68,68',
    name: 'Public Safety',
    descriptor: 'Roads, Highways & Crowds',
    number: '05',
    icon: 'shield',
    problem: 'Public infrastructure cameras watch millions of people daily with no intelligence to identify incidents or threats as they happen.',
    chips: ['Crowd Monitoring', 'Incident Detection', 'Highway Surveillance'],

    heroH1: ['Millions of people.', 'Thousands of cameras.', 'One intelligent eye watching all of it.'],
    heroProblem: 'Public infrastructure cameras across roads, highways, markets, and civic spaces generate more footage than any monitoring team can watch. Incidents are detected only after they have already caused harm.',
    heroSolution: 'OnekBytes connects to existing public surveillance infrastructure and adds real-time incident detection, crowd analysis, and automated alerts — turning passive civic cameras into active public safety systems.',
    heroStat: '24 cameras active · 2 incidents detected today',
    heroStatCameras: '24 cameras processing',
    heroImage: '/indian_city.png',

    challengeHeading: 'Public cameras watch. No one has time to watch the watchers.',
    challengeP1: 'A city-wide CCTV network generating 10,000 hours of footage per day cannot be meaningfully monitored by human operators. Critical incidents — accidents, crowd surges, disturbances — are missed as they happen.',
    challengeP2: 'The cost of delayed response is measured in lives. A road accident with no immediate alert means emergency services arrive minutes later. A crowd surge detected 5 minutes too late becomes a tragedy.',
    challengeP3: 'Smart city camera upgrades require replacing entire networks at enormous public expense. OnekBytes adds AI intelligence to the cameras already installed across your city — no replacements, no budget overruns.',
    beforeItems: [
      'Operators cannot monitor all feeds simultaneously',
      'Road accidents reported by bystanders, not cameras',
      'Crowd density monitoring requires manual assessment',
      'Suspect identification relies on manual footage review',
      'Different agencies have no unified alert routing',
    ],
    afterItems: [
      'All cameras monitored simultaneously by AI in real time',
      'Road accidents detected and emergency services alerted',
      'Crowd density thresholds trigger automatic civic alerts',
      'Suspect search across all networked cameras in real time',
      'Alerts routed to correct agency automatically by event type',
    ],

    steps: [
      { icon: 'network', num: '01', title: 'Connect to municipal camera network', desc: 'We integrate with your existing smart city CCTV infrastructure — all camera types, all protocols supported.' },
      { icon: 'settings', num: '02', title: 'Configure detection parameters for public environment', desc: 'Crowd thresholds, road incident types, restricted zones — configured for your city\'s specific requirements.' },
      { icon: 'eye', num: '03', title: 'City-wide real-time monitoring begins', desc: 'Every camera feed processed simultaneously. Incidents detected in real time, not after manual review.' },
      { icon: 'bell', num: '04', title: 'Incidents alert the appropriate authority immediately', desc: 'Traffic alerts go to traffic control. Crowd alerts go to civic authority. Disturbance alerts go to police.' },
    ],

    features: [
      { icon: 'users', title: 'Crowd Density Monitoring', desc: 'Detects dangerous crowd buildup at public events, markets, and chokepoints. Alerts civic authorities before stampede risk develops.' },
      { icon: 'car', title: 'Road and Highway Incident Detection', desc: 'Identifies accidents, stalled vehicles, wrong-way drivers, and highway hazards in real time — alerts traffic control.' },
      { icon: 'alert-triangle', title: 'Unauthorized Gathering Detection', desc: 'Flags unusual gatherings in restricted areas, public disturbances, and incidents that require immediate law enforcement response.' },
      { icon: 'search', title: 'Missing Person and Suspect Tracking', desc: 'Assists law enforcement with real-time facial recognition search across the monitored camera network.' },
      { icon: 'moon', title: 'Night Surveillance and Low-Light Detection', desc: 'Continues reliable detection in low-light and night conditions using infrared-compatible processing on existing camera feeds.' },
      { icon: 'git-branch', title: 'Multi-Agency Alert Routing', desc: 'Routes different alert types to appropriate authorities — traffic police, local police, fire department, medical response.' },
    ],

    useCases: [
      { icon: 'car', title: 'Road accident detection', scenario: 'Vehicle collision detected on highway camera', response: 'Automatic alert to traffic control with location, timestamp, and snapshot', result: 'Emergency response dispatched faster' },
      { icon: 'users', title: 'Crowd dangerously dense at market', scenario: 'Crowd density exceeds safe threshold', response: 'Alert to civic authority and local police for crowd management', result: 'Intervention before stampede conditions develop' },
      { icon: 'search', title: 'Suspect identification request', scenario: 'Law enforcement needs to locate a person', response: 'Real-time search across all networked cameras in the area', result: 'Location identified faster than manual camera review' },
      { icon: 'alert-triangle', title: 'Public disturbance escalation', scenario: 'Altercation detected growing in size', response: 'Alert to nearest police station with live feed and location', result: 'Police arrive during incident, not after' },
    ],

    galleryImages: [
      { url: '/indian_city.png', caption: 'Smart city surveillance: crowd density monitoring active' },
      { url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', caption: 'Highway incident detection: stalled vehicle flagged automatically' },
      { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80', caption: 'Public safety control room: city-wide incident dashboard' },
      { url: 'https://images.unsplash.com/photo-1504711331083-9c895941bf81?w=500&q=80', caption: 'Night mode surveillance: low-light detection enabled on highway' },
      { url: 'https://images.unsplash.com/photo-1516900448138-898720b936c7?w=600&q=80', caption: 'Municipal camera network integration — edge processing at pole' },
    ],

    ctaHeadline: 'Public safety cannot wait for manual review. Deploy intelligence at the edge.',
  },

  {
    id: 'women-safety',
    slug: '/solutions/women-safety',
    accent: '#EC4899',
    accentDark: '#9D174D',
    accentRgb: '236,72,153',
    name: 'Women Safety',
    descriptor: 'Proactive Public Protection',
    number: '06',
    icon: 'heart-handshake',
    problem: 'Women face safety threats in public spaces that current passive surveillance cannot detect or respond to until after harm has occurred.',
    chips: ['Threat Detection', 'Distress Recognition', 'Instant Alerts'],

    heroH1: ['She should be able to walk anywhere.', 'Our technology makes sure', 'someone is always watching.'],
    heroProblem: 'Women face safety threats in public spaces, campuses, offices, and transit areas — in situations that current passive surveillance cannot identify or respond to in time. The camera records. No one acts until it is too late.',
    heroSolution: 'OnekBytes adds real-time threat detection to existing cameras — detecting distress situations, suspicious following behavior, and incidents as they develop — and alerts the right people immediately.',
    heroStat: 'Monitoring active · Safe environment confirmed',
    heroStatCameras: '18 cameras processing',
    heroImage: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=80',

    challengeHeading: 'The camera was there. It just did not understand what it was seeing.',
    challengeP1: 'Existing surveillance systems record everything but detect nothing. A camera captures a threatening situation developing over minutes — but without AI, no one is alerted until after harm has occurred and the footage is reviewed.',
    challengeP2: 'Physical security cannot be present everywhere, especially in large campuses, transit areas, and public spaces after dark. The very places that need the most protection have the least consistent human oversight.',
    challengeP3: 'SOS buttons and panic alarms require the person in danger to act calmly under stress. Camera-based AI detection works passively — it alerts security even when the person cannot.',
    beforeItems: [
      'Cameras record incidents but trigger no alerts',
      'Isolated areas have no meaningful human monitoring',
      'SOS systems require the person in danger to act',
      'Following behavior goes undetected until escalation',
      'After-hours areas have reduced security presence',
    ],
    afterItems: [
      'Threatening situations trigger alerts as they develop',
      'Isolated and poorly lit areas monitored continuously',
      'Camera-based detection works without user action',
      'Suspicious following detected and security alerted',
      'After-hours areas have the same protection as peak hours',
    ],

    steps: [
      { icon: 'plug', num: '01', title: 'Connect to cameras in your environment', desc: 'Whether campus, office, public space, or transit area — we connect to cameras already installed in your environment.' },
      { icon: 'settings', num: '02', title: 'Configure safety parameters', desc: 'Define restricted areas, configure distress detection, and set alert routing to appropriate responders for your environment.' },
      { icon: 'eye', num: '03', title: '24/7 proactive monitoring begins', desc: 'Our AI watches for threatening patterns, suspicious following, and distress indicators continuously — not just when a guard is watching.' },
      { icon: 'bell', num: '04', title: 'Instant alerts reach security and authorities', desc: 'In seconds — not minutes — the right people are notified with location, live view, and incident context.' },
    ],

    features: [
      { icon: 'user-check', title: 'Suspicious Following Detection', desc: 'Identifies when an individual is being followed for extended duration and distance. Alerts security personnel immediately.' },
      { icon: 'activity', title: 'Distress and Unusual Behavior Recognition', desc: 'Detects body language and movement patterns consistent with distress, harassment, or confrontation requiring intervention.' },
      { icon: 'moon', title: 'Restricted Area and Isolated Location Monitoring', desc: 'Monitors poorly lit, isolated, or high-risk areas that are difficult for guards to watch continuously — with instant alert on detection.' },
      { icon: 'bell', title: 'SOS Alert Integration', desc: 'Works with or without a dedicated SOS button — camera-based detection triggers alerts without requiring the person in distress to act.' },
      { icon: 'shield', title: 'After-Hours Campus and Transit Safety', desc: 'Continuous monitoring of campus paths, parking areas, transit stops, and corridors after hours when physical security is reduced.' },
      { icon: 'file-text', title: 'Incident Documentation for Legal Action', desc: 'Every detected incident is timestamped, captured, and stored — providing complete evidence for reporting and legal proceedings.' },
    ],

    useCases: [
      { icon: 'user-check', title: 'Suspicious following in parking area', scenario: 'Individual follows the same person for extended duration in parking area', response: 'Alert to security guard with location and live camera view', result: 'Guard intercepts before incident escalates' },
      { icon: 'moon', title: 'Isolated area at night', scenario: 'Person alone in isolated campus path or parking area at night', response: 'Increased monitoring sensitivity, security notified of presence and location', result: 'Security does a welfare check proactively' },
      { icon: 'activity', title: 'Distress behavior detected', scenario: 'Movement pattern and body language consistent with distress or confrontation', response: 'Immediate alert to security with live feed access', result: 'Response within seconds, not after incident ends' },
      { icon: 'bell', title: 'After-hours campus presence', scenario: 'Person alone on campus path after security hours in low-light area', response: 'Continuous monitoring active, security alerted to location', result: 'Safety maintained even when guards are not physically present' },
    ],

    galleryImages: [
      { url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80', caption: 'Campus safety monitoring: well-lit paths with continuous AI surveillance' },
      { url: 'https://images.unsplash.com/photo-1501139083538-0139583c060f?w=600&q=80', caption: 'Distress detection: behavioral pattern analysis in progress' },
      { url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80', caption: 'Safety monitoring dashboard: all zones confirmed secure' },
      { url: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=500&q=80', caption: 'Night mode: isolated area monitoring active with full coverage' },
      { url: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80', caption: 'Edge device installed on campus safety camera network' },
    ],

    ctaHeadline: 'Every woman deserves to feel safe everywhere. Deploy OnekBytes today.',
  },
];

export const getSectorById = (id) => sectors.find((s) => s.id === id);
