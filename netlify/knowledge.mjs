// Power Button chatbot knowledge base.
// Everything the assistant is allowed to state comes from this file.
// Sources: Power Button Company Profile 2025 and the live website.
// To add a fact: add it to FACTS or add a question to FAQ, then push.
// To fill a gap: move the item out of UNKNOWN and write the real answer in FAQ.

export const WHATSAPP = "263784202778"; // 078 420 2778

export const FACTS = `
COMPANY
- Name: Power Button (Pvt) Ltd, often written PowerButton. Home of KANDYconnect, its internet (ISP) platform.
- What it is: a privately owned, emerging infrastructure provider in telecommunications, networking and IT services, delivering turnkey solutions. Founded on telecommunications engineering and practical network deployment.
- Clients served: community networks, agricultural enterprises, small and medium-sized businesses, and institutions. Works with equipment vendors and technology partners.
- Mission: to provide intelligent, high-performance connectivity solutions that empower communities, businesses and institutions through reliable infrastructure, optimised network management and innovative technologies.
- Vision: to become the partner and internet service provider of choice for clients, and a company whose staff are proud to be part of it.
- Tagline: "Everything wireless and wired." Promise: projects delivered efficiently, on time, within budget and to international best-practice standards, with continuous improvement.

CONTACT
- WhatsApp: +263 78 420 2778 (best for quotes and enquiries).
- Phone: +263 78 420 2778, +263 78 543 8143, +263 78 389 3890, +263 77 251 2414.
- Email: powerbuttoninc@outlook.com
- Office: Shop 3, Damascus Mall, Southlea Park, Harare, Zimbabwe.
- Website: powerbuttonzw.netlify.app

SERVICES
1. Internet service provision (ISP): high-performance wired and wireless internet for communities, enterprises and institutions, including in challenging or underserved areas. Capabilities: point-to-point and point-to-multipoint wireless, fibre and Ethernet distribution, last-mile connectivity, bandwidth allocation and traffic management, network access control and user authentication, subscription-based internet (the KANDYconnect platform), network monitoring and uptime optimisation. Helps clients manage usage across work and residential environments.
2. Optical fibre: full installation and commissioning of fibre networks; fusion and mechanical splicing of single-mode and multimode fibre; end-to-end testing with OTDR and OLTS (optical loss test set) and certification with documented traces; backbone and access networks; cable blowing and duct installation; air-blown and mini fibre cable; trenching to safety standards; as-built records and design drawings; dark fibre leasing negotiation where available. Done to international telecommunications standards. Fibre applications: LANs, MANs, WANs, SANs, links within and between buildings, intelligent transportation systems and telecom networks. Multimode suits short runs (LANs, video surveillance); single-mode suits long distances.
3. Structured cabling (low voltage): design and installation; Cat5, Cat5e, Cat6, Cat6a and Cat7, plus single-mode and multimode fibre; MDF and IDF buildouts; cable management and labelling; testing and certification; riser management and extending demarcation points over fibre or copper; old unused cabling is stripped out rather than run over; changes documented and photographed to support manufacturer warranties; conduit work by the team's electricians. Lifecycle: consultation, site survey, design and engineering, procurement, installation, certification, maintenance.
4. Wireless networks: non-line-of-sight solutions, point-to-point and point-to-multipoint links, broadband links, carrier-grade wireless, Wi-Fi, Wi-Fi mesh, WiMAX, intelligent bridging and routing.
5. Cellular radio and transmission planning: 3G, 4G, LTE, 5G, small cell, DAS, Wi-Fi and WiMAX coverage plots and database planning; fibre route planning; PDH and SDH transmission link budgets; installation and commissioning of radio and optical transmission equipment with frequency and tributary records; compression, timeslot grooming and cross-connection planning; installation, commissioning, integration, optimisation and maintenance of base stations, base station controllers and transcoders, including antenna optimisation. Teams of riggers, technicians and engineers.
6. Security and access control: CCTV surveillance design and deployment; access control (biometric, card-based, smart locks); integrated security networks; monitoring and maintenance.
7. Network management and maintenance: monitoring, optimisation, support. The profile lists 24/7/365 support as part of the cabling offer.
8. IT support: e.g. managed on-site IT support and business email (see projects).
8b. Branch networks and managed IT: office and branch networks on Ubiquiti UniFi (including the UniFi Dream Machine Pro, UniFi switches and access points), Cisco and MikroTik equipment; site-to-multi-site VPNs so branches share phone systems (VoIP/IPBX), files and servers; on-site IT support.
10. Free network check: a free, no-obligation 30-minute on-site check for businesses, schools and organisations in and around Harare. Power Button tests internet speed at the router and in the farthest work area, Wi-Fi coverage room by room, slowdowns under load (bufferbloat), backup internet and power, and security basics (default passwords, old firmware, guests on the staff network). The client receives a one-page report within 24 hours with what is wrong, what to fix and what it costs. Book on WhatsApp +263 78 420 2778. Works with any internet service, including Starlink, fibre and LTE.
9. Starlink: Power Button supplies Starlink satellite internet kits and installs them. (Do not say Power Button is an official or authorised Starlink reseller or partner; the sources don't say so. Kit prices and Starlink subscription prices are not given.)

HOW THEY WORK
- Turnkey: consultation, site survey, design, procurement, installation, certification (testing and documentation), maintenance.
- A quote normally starts with the client's brief, then a site survey, then a quotation.
- Strengths: end-to-end capability, system-level design, hands-on field experience, adaptability to urban and remote sites, use of smart and AI-based technologies.
- Coverage: services in urban, peri-urban and remote locations across Zimbabwe. Based in Southlea Park, Harare.

PROJECTS (close-out samples available on request)
- KANDYconnect community internet, Harare South: subscription-based wireless ISP for underserved communities; PtP and PtMP design, access nodes, central access control and user management, bandwidth allocation, monitoring. Result: stable, lower-cost internet through shared infrastructure.
- ZNDU campus network, Zimbabwe National Defence University: secure campus LAN/WAN, wireless links across campus zones, switches, routers and firewalls, structured cabling, VLAN segmentation, bandwidth and access policies, monitoring.
- Aganang Group (Harare and Kariba): managed on-site IT support, an encrypted link between the town shop and head office (shop PCs reach head office servers and CCTV, shop phones on the head office phone system), and the network design for the group's Kariba lodge (separate guest and staff Wi-Fi, internal VoIP phones, IP CCTV with recording and remote viewing, outdoor-rated cabling and earthing).
- Sakubva Industrial Hub, Mutare: 100 high-availability email accounts set up and supported.
- Equipment cabinet refits: old tangled cabling removed, then recabled, labelled and documented.

COMING SOON (not available yet, no launch date given)
- Hosted locally on Power Button's own servers in Southlea Park: cloud storage, VoIP and PBX business phone lines, off-site CCTV recording storage, backup as a service.
`;

// Things the sources do not say. The assistant must not guess these.
export const UNKNOWN = [
  "Prices of any service, installation fees, packages or monthly plans",
  "Starlink kit prices, Starlink installation fees, Starlink monthly plan prices, stock and delivery times",
  "KANDYconnect hotspot voucher prices, data bundles, speeds and where to buy vouchers",
  "Exactly which streets or areas KANDYconnect internet covers",
  "Office opening hours",
  "Payment methods (EcoCash, cash, bank transfer, USD or ZiG)",
  "How long installations or site surveys take",
  "Length of workmanship warranty",
  "Whether equipment can be bought on its own",
  "Support response times and after-hours call-out fees",
  "Launch dates and prices of the coming-soon hosted services",
  "Job vacancies and internships",
];

// Ready answers. Used as examples for the AI and as the fallback when the AI is unavailable.
// k = keywords that point to the answer (lower case).
export const FAQ = [
  { q: "Do you offer a free network check?", k: ["free","network check","check my network","assessment","audit","slow internet","slow wifi","site check"],
    a: "Yes. We offer a free, no-obligation 30-minute network check for businesses, schools and organisations in and around Harare. We test your internet speed, Wi-Fi coverage room by room, slowdowns under load, your backup internet and power, and basic security, then send you a one-page report within 24 hours with what to fix and what it costs. Book it on WhatsApp at +263 78 420 2778." },
  { q: "What does Power Button do?", k: ["what do you do","services","offer","company","about","who are you"],
    a: "Power Button is a Zimbabwean telecommunications and networking company, and the home of KANDYconnect. We provide internet service, fibre installation, structured cabling, wireless links, Starlink kit supply and installation, radio and transmission planning, CCTV and access control, and network maintenance, from site survey right through to certification and support." },
  { q: "Where are you located?", k: ["where","located","location","address","office","visit","directions","mall"],
    a: "Our office is at Shop 3, Damascus Mall, Southlea Park, Harare." },
  { q: "How do I contact you?", k: ["contact","phone","call","number","email","reach","talk"],
    a: "WhatsApp us on +263 78 420 2778, or call +263 78 420 2778, +263 78 543 8143, +263 78 389 3890 or +263 77 251 2414. Email: powerbuttoninc@outlook.com." },
  { q: "How do I get a quote?", k: ["quote","quotation","estimate","proposal","cost","price","how much","charge","rates","fee"],
    a: "Every job is priced for the site, so we don't publish fixed prices. Send us your brief on WhatsApp (+263 78 420 2778): what you need connected, where, and roughly how many users or devices. We then arrange a site survey and send a quotation." },
  { q: "Do you provide home internet?", k: ["home internet","wifi at home","residential","house","connect my home","internet package","plans","subscribe"],
    a: "Yes, we provide internet through our KANDYconnect platform using wireless and fibre. Coverage and packages depend on your area, so the team will confirm what is available at your address." },
  { q: "What is KANDYconnect?", k: ["kandyconnect","kandy","hotspot"],
    a: "KANDYconnect is our subscription-based community internet platform. It started in Harare South to bring stable, more affordable internet to underserved communities through shared wireless infrastructure, with central user management and fair bandwidth sharing." },
  { q: "How much are KANDYconnect vouchers?", k: ["voucher price","voucher prices","bundle","data bundle","package price","speed","mbps"],
    a: "I don't have current voucher prices or bundle details. The team can give you today's prices on WhatsApp." },
  { q: "Do you cover my area?", k: ["cover","coverage","area","available in","my location","town","city","rural","remote","outside harare"],
    a: "We work in urban, peri-urban and remote areas across Zimbabwe. For KANDYconnect internet at a specific address, the team needs to check coverage, so share your location with them on WhatsApp." },
  { q: "Do you install fibre?", k: ["fibre","fiber","splicing","otdr","duct","trench","ftth"],
    a: "Yes. We install and commission fibre networks: fusion and mechanical splicing, OTDR and loss testing with certification, backbone and access networks, ducts, cable blowing and trenching, with as-built records, all to international telecommunications standards." },
  { q: "Do you do structured cabling for offices?", k: ["cabling","cable","cat6","cat5","cat7","office network","lan","rack","cabinet","patch","network points"],
    a: "Yes. We design and install structured cabling from Cat5e to Cat7 plus fibre, build out MDF and IDF rooms and cabinets, label everything, and test and certify the result. We remove old unused cables instead of running over them, and document changes to protect your manufacturer warranty." },
  { q: "Can you link two buildings or sites?", k: ["link","two buildings","point to point","ptp","bridge","connect branch","site to site","between"],
    a: "Yes. We build point-to-point and point-to-multipoint wireless links, fibre links between buildings, and encrypted site-to-site connections between offices, like the shop-to-head-office link we built for Aganang Group." },
  { q: "Do you install Wi-Fi?", k: ["wifi","wi-fi","wireless","access point","mesh","signal","coverage in my building","weak"],
    a: "Yes. We design and install Wi-Fi and Wi-Fi mesh networks, including separate guest and staff networks, and carrier-grade outdoor wireless." },
  { q: "Do you install CCTV?", k: ["cctv","camera","cameras","surveillance","security","nvr","dvr"],
    a: "Yes. We design and install CCTV systems, including IP cameras with recording and remote viewing, and we monitor and maintain them." },
  { q: "Do you do access control?", k: ["access control","biometric","fingerprint","card","smart lock","door"],
    a: "Yes. We install biometric, card-based and smart-lock access control, integrated with your security network." },
  { q: "Do you do radio and transmission planning?", k: ["radio","transmission","rf","coverage plot","lte","5g","4g","3g","das","small cell","base station","sdh","pdh","rigger","tower","mast","antenna"],
    a: "Yes. We do 3G to 5G, small cell and DAS coverage planning, fibre route planning and PDH and SDH link budgets, and our riggers, technicians and engineers install, commission and optimise radio and transmission equipment and base stations." },
  { q: "Do you offer IT support?", k: ["it support","support","computer","maintenance","repair","troubleshoot","fix","help desk","managed"],
    a: "Yes. We provide network maintenance and managed IT support, for example on-site support, reconnecting workstations to file servers, business email and CCTV upkeep, as we do for Aganang Group." },
  { q: "Do you set up business email?", k: ["email","e-mail","mail accounts","domain email"],
    a: "Yes. For example, we set up and support 100 high-availability email accounts for Sakubva Industrial Hub in Mutare." },
  { q: "Do you offer 24/7 support?", k: ["24/7","24 7","after hours","weekend","night","emergency","urgent","down","outage","not working"],
    a: "Our company profile lists 24/7/365 support as part of our maintenance offer. For anything urgent, message or call the team on +263 78 420 2778." },
  { q: "What are your opening hours?", k: ["hours","open","close","opening","time","saturday","sunday"],
    a: "I don't have our opening hours. Please check with the team on WhatsApp before you visit." },
  { q: "How do I pay?", k: ["pay","payment","ecocash","cash","usd","zig","bank","transfer","swipe"],
    a: "I don't have the payment options. The team will confirm them with your quotation." },
  { q: "How long does an installation take?", k: ["how long","duration","timeline","when can you","turnaround","days"],
    a: "That depends on the job and is set after the site survey. The team will give you a timeline with the quote." },
  { q: "What is your process?", k: ["process","steps","how do you work","procedure","method"],
    a: "We work in seven steps: consultation, site survey, design, procurement, installation, certification (testing and documentation), and ongoing maintenance." },
  { q: "Which projects have you done?", k: ["projects","experience","clients","portfolio","references","past work","done before","zndu","aganang"],
    a: "Our projects include the KANDYconnect community internet network in Harare South, the Zimbabwe National Defence University campus network, IT support, a shop-to-head-office link and a Kariba lodge network design for Aganang Group, and 100 email accounts for Sakubva Industrial Hub. Close-out samples are available on request." },
  { q: "Do you offer cloud or hosting services?", k: ["cloud","hosting","storage","backup","voip","pbx","phone system","server","data centre","data center"],
    a: "These are coming soon: cloud storage, VoIP and PBX phone lines, off-site CCTV storage and backup as a service, hosted on our own servers in Southlea Park. There is no launch date yet; the team can add you to their list." },
  { q: "Do you give a warranty?", k: ["warranty","guarantee"],
    a: "Our cabling work follows manufacturers' installation rules and we document changes so their product warranties stay valid. The team will confirm the warranty terms for your job in the quote." },
  { q: "Do you sell and install Starlink?", k: ["starlink","satellite","satellite internet","dish"],
    a: "Yes. We supply Starlink kits and install them for you. For a quote, message the team on WhatsApp (+263 78 420 2778) with your location." },
  { q: "Do you sell equipment?", k: ["sell","buy","router","equipment","hardware","shop"],
    a: "We supply equipment as part of our installations. I don't know whether we sell items on their own, so please ask the team." },
  { q: "Are you hiring?", k: ["job","jobs","vacancy","hiring","internship","attachment","work for you","career"],
    a: "I don't have information on vacancies. You can email powerbuttoninc@outlook.com." },
];
