/**
 * Work Experience Data
 * --------------------
 * - `featuredRole`: Fleet Robotics with executive summary + 8 R&D domain deep dives.
 * - `priorRoles`: Chronological list of prior work & leadership roles.
 *
 * To add a new role or deliverable, simply append to the relevant array.
 * Domain and deliverable counts update automatically.
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.experience = {
  currentRole: {
    id: 'eccentric-machines',
    company: 'Eccentric Machines',
    role: 'Founding Multiphysics Digital Twin & Computational Mechanics Lead',
    dates: 'November 2026 – Present',
    location: 'Brooklyn, NY',
    overview: 'Founding lead building parameterized, executable multiphysics digital twins for next-generation robotic systems—connecting simulation, control development, experimental validation, and design optimization in a rapid, collaborative engineering process.',
    highlights: [
      'Architecting and building parameterized, executable multiphysics digital twins from the ground up',
      'Connecting physics-based simulation, control development, experimental validation, and design optimization into a unified, rapid engineering loop',
      'Applying computational mechanics, applied physics, and hands-on hardware engineering to guide system architecture and accelerate hardware–software co-design'
    ]
  },

  featuredRole: {
    id: 'fleet-robotics',
    company: 'Fleet Robotics (Gobo Robotics)',
    role: 'Principle Research and Development Engineer (Previously Senior Robotics and Magnetics Analytical Engineer)',
    dates: 'March 2024 – October 2026',
    location: 'Somerville, MA',
    overview: 'Multidisciplinary robotics R&D spanning electromagnetic adhesion, robot simulation and kinematics, mechanical testing, materials engineering, intellectual property, laboratory infrastructure, EHS compliance, prototyping, and technical team development.',
    pillars: [
      {
        title: 'Electromagnetic R&D',
        subtitle: 'EPM design, validation, QA & optimization',
        accent: 'teal',
        domainId: 'fleet-sec-01'
      },
      {
        title: 'Simulation & Controls',
        subtitle: 'MuJoCo, CAD pipelines, CI & sensor emulation',
        accent: 'blue',
        domainId: 'fleet-sec-02'
      },
      {
        title: 'Testing Infrastructure',
        subtitle: 'Mechanical, waterproofing, RTK & custom test rigs',
        accent: 'gold',
        domainId: 'fleet-sec-04'
      },
      {
        title: 'Technical Leadership',
        subtitle: 'IP, EHS, vendors, interns & external collaborators',
        accent: 'teal',
        domainId: 'fleet-sec-08'
      }
    ],
    executiveSummary: [
      'Performed extensive FEA using COMSOL Multi-Physics simulations (AC/DC, coupled thermal/mechanical) and LTSpice/SciPy to deliver predictive solutions for autonomous amphibious robotics performing ship hull inspections',
      'Architected system-level mechanical and electromagnetic designs—including custom fasteners, injection-molded and overmolded/sealed hardware, rubber-to-metal bonded parts, flex PCBs, cables, and connectors—transitioning concepts through <strong>EVT/DVT/PVT</strong> validation phases',
      'Team lead for the design and simulation of custom, low-power, waterproof, switchable, high-friction magnetic robotic hardware—improving adhesion performance by <strong>61% within the first month</strong> and evolving the architecture to achieve over <strong>400% improvement</strong> and total magnetic pull strength exceeding <strong>24 kN</strong>',
      'Scaled custom actuator and magnetics manufacturing pipeline from prototype to in-house production of <strong>>200 units</strong>, instituting tight quality control, cost-reduction revisions, reliability forecasting, and lifecycle assessment',
      'Developed a fully parameterized physics-based simulation environment (Python, MuJoCo, Unity) integrated with <strong>Bayesian optimization, reinforcement learning, and design-space exploration</strong> to de-risk software development, optimize multi-motor gaits, and bridge sim-to-real performance',
      'Led hardware-in-the-loop (HIL) testing infrastructure (CNC-machined, pneumatic, and sensor-integrated rigs) to benchmark model predictions against empirical data and close the simulation–hardware feedback loop',
      'Authored the foundational IP strategy framework and <strong>drafted 7 patent applications</strong>, safeguarding proprietary mechanical, electromagnetic, hardware, and software engineering assets',
      'Managed rapid prototyping facilities (FDM/resin 3D printers, precision CNC machining, laser cutters, and fume hoods) and mentored <strong>nearly a dozen engineering interns and technicians</strong>',
      'Diagnosed electromechanical system failures (magnetics, tolerances, flex PCBs, firmware, power delivery) and collaborated with global sourcing partners while overseeing ITAR and EAR export compliance',
      'Co-authored multiple <strong>Phase 1 and Phase 2 US Navy SBIR</strong> and industry grant proposals focused on advanced materials, electromagnetic systems, simulation environments, and autonomous robot operations',
      'Served as lead EH&S officer, managing hazardous materials, safety training, and compliance protocols across R&D, BSL-1 labs, and small-batch manufacturing'
    ],
    domains: [
      {
        id: 'fleet-sec-01',
        code: '01',
        title: 'Electromagnetic Adhesion (EPM) Development',
        shortTitle: 'EPM Adhesion',
        subtitle: 'Development, optimization, manufacturing, characterization, and production readiness.',
        accent: 'teal',
        defaultOpen: true,
        items: [
          'Led development, optimization, manufacturing, calibration, and testing of electromagnetic permanent-magnet (EPM) adhesion systems, including V2.1 hardware and future R&D concepts.',
          'Architected system-level mechanical and electrical subsystems—including custom fasteners, magnetic assemblies, injection-molded parts, overmolded and sealed hardware, rubber-to-metal bonded parts, flex PCBs, cables, and connectors—applying GD&T and tolerance stack-ups to balance tight packaging, magnetic coupling, and marine sealing constraints.',
          'Scaled custom EPM actuator and magnetics manufacturing from prototype to in-house production of <strong>over 200 units</strong>, instituting scalable quality control, performance analytics for reliability forecasting, lifecycle assessment, and cost-reduction revisions.',
          'Optimized electromagnetic and electrical assemblies across coupled multiphysics simulations (COMSOL, LTSpice, SciPy).',
          'Sourced custom electromagnetic components, steels, coatings, polymers, and manufacturing materials; worked directly with vendors to define specifications, obtain competitive quotes, and maintain consistent magnetic and mechanical properties.',
          'Performed incoming QA and compatibility assessments covering ferromagnetic performance, nickel coatings, waterproofing, chemical exposure, temperature, friction, compression, and material interactions.',
          'Maintained EPM CAD, manufacturing documentation, calibration procedures, custom test hardware, and Python-based analysis/control tools.',
          'Developed analytical, numerical, reluctance-network, and ODE-based electromagnetic models to support EPM performance prediction and optimization.',
          'Developed mappings between magnetometer measurements, EPM operating state, normal/shear force, footpad behavior, paint/coating thickness, temperature, acceleration, vibration, buoyancy, biofouling, and other environmental factors to quantify operational factors of safety.',
          'Characterized adhesion performance, magnetic safety margins, operational limits, failure modes, waterproofing, and long-term reliability; supported development of burn-in and maximum-operating-limit testing.',
          'Designed electromechanical fixtures, calibration systems, and assessment tools for EPM characterization and production QA.',
          'Researched current electromagnetic adhesion literature and identified future R&D directions for improving force density, reliability, and manufacturability.',
          'Communicated EPM performance, operational constraints, and factors of safety to customers, stakeholders, grant reviewers, and internal engineering teams.',
          'Authored and edited grant materials relating to Fleet\'s electromagnetic adhesion technology.'
        ]
      },
      {
        id: 'fleet-sec-02',
        code: '02',
        title: 'Robot Simulation, Dynamics & Kinematics',
        shortTitle: 'Simulation & Kinematics',
        subtitle: 'Physics modeling, CAD-to-simulation pipelines, CI validation, and simulated hardware behavior.',
        accent: 'blue',
        defaultOpen: false,
        items: [
          'Developed and maintained physics-based robot simulation environments, engineering calculators, and performance-analysis tools covering statics, dynamics, adhesion factors of safety, brushing coverage, and locomotion.',
          'Coupled multiphysics MuJoCo simulation environments with COMSOL FEA to model electromagnetic performance, contact mechanics, thermal/mechanical dynamics, motor performance, and rubber friction across steel-wall and animated ship-hull environments.',
          'Integrated <strong>Bayesian optimization and reinforcement learning</strong> to tune multi-motor control parameters, refine robot gaits, and bridge sim-to-real performance for autonomous amphibious operations.',
          'Built <strong>design-space exploration</strong> tools linking kinematic constraints, motorized joint torque-speed profiles, and mass distributions to inform actuator sizing, robot geometry, energy efficiency, and optimized sensor placement.',
          'Created pipelines for translating production CAD geometry, mass properties, centers of mass, moments of inertia, friction parameters, joint geometry, travel limits, and other physical parameters into kinematically accurate simulation models.',
          'Maintained Python tooling that automatically populates robot XML models using physical attributes derived from current CAD releases.',
          'Developed CI-oriented simulation tests to identify incompatibilities between mechanical design releases and software behavior.',
          'Simulated robot sensors, cameras, field of view, lens distortion, environmental behavior, and visual feedback for integration with the broader software stack and WebUI.',
          'Spoofed firmware and hardware communications within simulation so higher-level software could interact with simulated hardware using representative robot feedback.',
          'Collected real-world vessel IMU data for injection into simulated or real robot data streams to evaluate filtering and motion-rejection performance.',
          'Maintained core simulation infrastructure and repositories to preserve compatibility as mechanical, firmware, and software architectures evolved.',
          'Designed a <strong>conference-ready robot model</strong> for external demonstrations and technical presentation.'
        ]
      },
      {
        id: 'fleet-sec-03',
        code: '03',
        title: 'Footpad, Friction & Materials Engineering',
        shortTitle: 'Footpad & Materials',
        subtitle: 'Mechanical behavior, adhesion interfaces, marine durability, and materials validation.',
        accent: 'gold',
        defaultOpen: false,
        items: [
          'Maintained footpad CAD and tracked critical geometric parameters governing EPM normal force, shear capacity, compliance, and adhesion.',
          'Characterized stress, strain, compression, creep, friction, thermal behavior, chemical compatibility, electrical effects, and magnetic interactions between compliant footpads, EPM assemblies, coatings, and vessel surfaces.',
          'Modeled and analyzed first-order tribological and contact mechanics behaviors—including compliance, friction, and soft material deformation—to optimize adhesion performance on wet, contaminated, and irregular hull surfaces.',
          'Conducted coefficient-of-friction studies across representative and edge-case surfaces including marine coatings, biofouling, rust, sand, contamination, and degraded substrates.',
          'Designed and sourced application-specific footpad concepts to optimize adhesion for individual ship deployments and surface conditions.',
          'Evaluated novel elastomers and polymers for saltwater durability, UV resistance, chemical compatibility, friction, manufacturability, temperature behavior, and mechanical compliance.',
          'Coordinated production of plastic dog-bone specimens for dockside mechanical testing and material characterization.',
          'Conducted ABS plug testing with WetLink-style interfaces to validate the use of additively manufactured parts in waterproof assemblies.'
        ]
      },
      {
        id: 'fleet-sec-04',
        code: '04',
        title: 'Hardware Test Infrastructure & Experimental Engineering',
        shortTitle: 'Test Infrastructure',
        subtitle: 'Custom rigs, RTK localization, waterproofing, automated testing, and external research collaboration.',
        accent: 'teal',
        defaultOpen: false,
        items: [
          'Designed, maintained, and upgraded specialized test systems including the EPM Stomper, EPM Slipper, Shimadzu calibration tester, linear-actuator dynamometer, EPM test machine, pressure-cycling systems, and CNC-machined, pneumatic, sensor-integrated <strong>hardware-in-the-loop (HIL)</strong> rigs to validate simulation predictions against empirical hardware data.',
          'Maintained CAD, firmware interfaces, microcontroller configurations, Python control scripts, sensor acquisition tools, and automated test routines for laboratory equipment.',
          'Developed multiple test-control profiles and post-processing workflows to extract useful information from sensor data while minimizing unnecessary repeat testing.',
          'Troubleshot firmware, embedded communications, microcontrollers, sensors, and data-acquisition systems supporting mechanical and electromagnetic experiments.',
          'Developed an internal waterproof Universal Cable Penetration (UCP) system used across robot housings and conducted reliability testing across multiple assemblies using automated pressure cycling.',
          'Scoped and implemented an RTK-GPS evaluation system targeting sub-centimeter robot localization alongside vessels.',
          'Built RTK rover and base-station hardware using RTK receivers, Raspberry Pi systems, battery packs, 900 MHz radios, and GPS antennas.',
          'Wrote Python software for streaming RTK correction data and collecting localization results; performed dockside vessel testing to assess signal integrity and positioning accuracy.',
          'Evaluated waterproofing approaches for GPS antennas while quantifying potential signal degradation.',
          'Developed theoretical mechanical-load calculations and experimental requirements for robot hydrodynamic, pressure-sealing, and structural testing.',
          'Coordinated technical work with Harvard, MIT, Stevens Institute of Technology, the University of New Hampshire, and the University of Michigan.',
          'Developed tow-tank test plans with MIT to characterize underwater mechanical loading and establish robot operating limits.'
        ]
      },
      {
        id: 'fleet-sec-05',
        code: '05',
        title: 'Intellectual Property & Technical Strategy',
        shortTitle: 'IP & Strategy',
        subtitle: 'Patent strategy, technical diligence, inventor attribution, prior art, and fundraising support.',
        accent: 'blue',
        defaultOpen: false,
        items: [
          'Served as a primary technical point of contact with external patent counsel and the Harvard ecosystem for intellectual-property development.',
          'Developed IP strategy around robotic locomotion, electromagnetic adhesion, compliant mechanisms, waterproof assemblies, linear actuators, friction interfaces, docking systems, operational methods, industrial design/aesthetics, sensor fusion, and user interfaces.',
          'Organized and consolidated Fleet\'s existing and prospective intellectual-property docket, technical disclosures, supporting documentation, and legal communications.',
          'Managed technical considerations surrounding inventor attribution, public disclosure, prior art, international filings, and IP due diligence.',
          'Authored Fleet\'s foundational IP strategy framework and <strong>drafted 7 patent applications</strong>, safeguarding proprietary mechanical, electromagnetic, hardware, and software engineering assets.',
          'Authored technical analyses and engineering responses to USPTO office actions supporting pending patent applications.',
          'Prepared Fleet\'s <strong>IP-status information as a structured table for fundraising and investor diligence</strong>.',
          'Supported development of a defensible near- and long-term strategy for protecting the company\'s robot architecture and core technologies.'
        ]
      },
      {
        id: 'fleet-sec-06',
        code: '06',
        title: 'Laboratory Safety, EHS & Facilities',
        shortTitle: 'Lab Safety & EHS',
        subtitle: 'Chemical compliance, fire safety, hazardous waste, documentation, and lab operations.',
        accent: 'gold',
        defaultOpen: false,
        items: [
          'Acted as a key interface between Fleet Robotics and Mori laboratory management for laboratory operations, facilities, fire safety, and regulatory compliance.',
          'Conducted monthly safety walks, maintained compliance documentation and laboratory signage, performed extinguisher inspections, and participated in recurring facilities and safety reviews.',
          'Maintained chemical inventories, HMIS information, SDS/MSDS documentation, container labeling, and physical safety documentation near chemical-storage areas.',
          'Regularly reviewed laboratory chemicals, storage practices, and processes for OSHA, fire-code, shipping, and hazardous-material compliance.',
          'Managed recirculating fume-hood maintenance and chemical-use restrictions to minimize exposure risk.',
          'Coordinated hazardous-waste disposal with Veolia, including copper/biocide-contaminated wastewater and IPA/resin waste from additive manufacturing.',
          'Supported MSDS/SDS, shipping-regulation, chemical-handling, and other laboratory compliance requirements.'
        ]
      },
      {
        id: 'fleet-sec-07',
        code: '07',
        title: 'Additive Manufacturing & Prototype Operations',
        shortTitle: 'Additive Mfg',
        subtitle: 'Printer reliability, consumables, resin safety, and day-to-day prototype readiness.',
        accent: 'teal',
        defaultOpen: false,
        items: [
          'Supervised rapid prototyping infrastructure—including a fleet of <strong>9 3D printers from 3 manufacturers</strong> (FDM and resin), precision CNC machining, laser cutters, and fume hoods—supporting on-demand production, firmware/hardware maintenance, and transitioning concepts through <strong>EVT/DVT/PVT</strong> validation phases.',
          'Performed preventative maintenance including lubrication, grease removal, PTFE replacement, nozzle/hotend servicing, filament clearing, cold pulls, filter replacement, and resin-system cleaning.',
          'Managed inventories of filament, resin, replacement hotends, nozzles, PTFE tubing, filters, and other printing consumables.',
          'Maintained compliant storage, labeling, handling, and hazardous-waste procedures for resin and IPA.',
          'Regularly cleaned resin-processing equipment and work areas to reduce chemical exposure and maintain safe laboratory operation.'
        ]
      },
      {
        id: 'fleet-sec-08',
        code: '08',
        title: 'Engineering Operations, Mentorship & Technical Leadership',
        shortTitle: 'Ops & Mentorship',
        subtitle: 'Cross-functional execution, team development, hiring, vendor coordination, and engineering operations.',
        accent: 'blue',
        defaultOpen: false,
        items: [
          'Established technical schedules and hired, managed, and mentored <strong>nearly a dozen engineering interns and a full-time manufacturing technician</strong>, overseeing initial production of key robot sub-assemblies, technical training, and experimental best practices.',
          'Maintained rigorous project and documentation hygiene using <strong>Atlassian tools (Jira, Confluence/Wiki) and GitHub</strong>, driving cross-team traceability across CAD releases, simulation frameworks, bi-weekly sprint planning, and hardware testing.',
          'Interviewed and evaluated candidates for internship and technician positions based on technical experience and project needs.',
          'Coordinated with sponsoring organizations regarding intern progress, funding, expectations, and program requirements.',
          'Wrote letters of recommendation and provided scholarship and career-development feedback.',
          'Maintained inventories and organization of EPM components, laboratory hardware, experimental supplies, and prototype materials.',
          'Worked across mechanical, electrical, firmware, software, manufacturing, legal, academic, vendor, and operational teams to translate engineering requirements into testable hardware and validated technical decisions.'
        ]
      }
    ]
  },

  priorRoles: [
    {
      id: 'prior-role-harvard',
      title: 'Post-Doctoral Research Fellow — Harvard University',
      period: 'Feb 2023 – Feb 2024',
      location: 'Cambridge, MA',
      category: 'Research & Teaching',
      accent: 'teal',
      defaultOpen: true,
      bullets: [
        'Served as team leader of the Soft Robotics Toolkit at the Harvard BioDesign Lab (Prof. Conor Walsh), directing translational research, product development, and commercialization strategy',
        'Developed 3 product lines for soft robotics education spanning silicone polymers, cardboard, injection-molded plastic, DC circuits, pressure vessels, and motors, acting as product owner with classroom testing',
        'Designed, coordinated, and taught educational product focus groups with two student cohorts in collaboration with EXPLO summer camps',
        'Oversaw cross-functional coordination among engineering, academic, and business teams, defining product requirements and validation criteria aligned with pedagogical and commercial objectives',
        'Co-taught a rapid hardware product development course for Harvard MBA students covering prototyping, electronics, debugging, and manufacturing methodologies',
        'Authored and contributed to multiple federal, regional, and industry research proposals, synthesizing technical feasibility analyses with market adoption strategies',
        'Mentored 7 students across multiple experience levels—including graduate researchers in implantable devices and robotics—and coordinated on exoskeleton rehabilitation research',
        'Participated in regional NSF I-Corps commercialization training at MIT (Spring 2023)'
      ]
    },
    {
      id: 'prior-role-osu',
      title: 'NSF Graduate Research Fellow and Teaching Assistant — Oregon State University',
      period: 'Fall 2017 – Fall 2022',
      location: 'Corvallis, OR',
      category: 'Research & Teaching',
      accent: 'blue',
      defaultOpen: true,
      bullets: [
        'Conducted 5+ years of research in soft robotics and smart-material actuation—integrating electromagnetics, materials science, and control theory—resulting in 5 first-author peer-reviewed publications and a patent',
        'Led multi-year investigations into hybrid actuator architectures with tunable stiffness and torque, developing analytical, magnetostatic, and FEA frameworks to study force transmission, torque modulation, and energy efficiency',
        'Designed custom simulation environments and quantitative experimental evaluation platforms to measure capability limits, contact dynamics, and mechanical/thermal performance of novel polymer-based soft actuators',
        'Taught numerous undergraduate engineering courses and labs covering robotics prototyping, hardware development, 3D printing, firmware, electronics, physics, electrical engineering, mathematical modeling, and material testing'
      ]
    },
    {
      id: 'prior-role-biz',
      title: 'Independent Business Owner',
      period: '2019 – 2023',
      location: 'Corvallis, OR',
      category: 'Entrepreneurship',
      accent: 'gold',
      defaultOpen: true,
      bullets: [
        'Founded and operated a profitable small-scale manufacturing business developing an MSLA 3D-printing and resin-casting pipeline for mass production of bespoke polyhedral tabletop dice sold via an online store, plus high-fidelity 3D visual renders for research and grant applications',
        'Managed full product lifecycle—design, fabrication, marketing, customer engagement, and delivery—while scaling operational workflows for small-batch manufacturing under tight timelines'
      ]
    },
    {
      id: 'prior-role-microbiome',
      title: 'CAD Consulting — Microbiome LLC',
      period: 'January 2021',
      location: '',
      category: 'Consulting',
      accent: 'teal',
      defaultOpen: true,
      summary: 'Provided CAD consulting, visualization, and grant documentation support'
    },
    {
      id: 'prior-role-cantrip',
      title: 'Silicone Mold Designer — Cantrip Candles',
      period: 'Summer 2019',
      location: 'Los Angeles, CA',
      category: 'Consulting',
      accent: 'gold',
      defaultOpen: true,
      summary: 'Designed molds for a boutique designer candlemaker in Los Angeles, CA'
    },
    {
      id: 'prior-role-intel',
      title: 'Graduate Computer Science Intern — Intel Corp.',
      period: 'Summer 2017',
      location: 'Hillsboro, OR',
      category: 'Industry',
      accent: 'blue',
      defaultOpen: true,
      bullets: [
        'Developed wearable devices—including wearable sensors, haptics, and biomechanics integrations for VR—combining ultrasound transducers, EMG, virtual reality, compliant materials, 3D printing, and Unreal Engine'
      ]
    },
    {
      id: 'prior-role-capstone',
      title: 'Senior Capstone/Coursework — University of Missouri',
      period: 'Fall 2016 – Spring 2017',
      location: 'Columbia, MO',
      category: 'Engineering',
      accent: 'teal',
      defaultOpen: true,
      bullets: [
        'Designed a modular, low-cost 3D-printed laparoscopic training kit for medical students',
        'Built a pulse oximeter entirely from base components and created a GUI interface through LabVIEW'
      ]
    },
    {
      id: 'prior-role-amgen',
      title: 'Amgen Scholar Summer Research Program — MIT',
      period: 'Summer 2016',
      location: 'Cambridge, MA',
      category: 'Research & Teaching',
      accent: 'blue',
      defaultOpen: true,
      bullets: [
        'Wrote MATLAB signal-processing pipelines for Mobile Anklebot overground (200 m track) and treadmill trials, integrating Butterworth-filtered ankle/knee kinematics (inversion/eversion, dorsiflexion/plantarflexion) with rectified EMG data (200 ms running average, heel-strike segmented) from four muscles',
        'Analyzed how stiffness changes and targeting specific muscle groups with the lower-leg assistive robot influenced locomotion and gait cycles, presenting "Effects of Stiffness Changes on Ankle Kinematics and Muscle Activity" at the MIT Amgen Symposium',
        'Networked across Amgen sites and toured main-campus Amgen facilities'
      ]
    },
    {
      id: 'prior-role-stemta',
      title: 'STEM Education Lab Teaching Assistant — University of Missouri',
      period: 'Fall 2015 – Spring 2017',
      location: 'Columbia, MO',
      category: 'Research & Teaching',
      accent: 'gold',
      defaultOpen: true,
      bullets: [
        'Taught undergraduate coursework and held office hours on 3D printer technologies, 3D modeling, and additive manufacturing strategies',
        'Assisted a research initiative designing 3D-printed educational kits for early education and optimizing a makerspace layout for creative output'
      ]
    },
    {
      id: 'prior-role-3dclub',
      title: 'President, 3D Printing Club — University of Missouri',
      period: '2015 – 2017',
      location: 'Columbia, MO',
      category: 'Leadership',
      accent: 'teal',
      defaultOpen: true,
      bullets: [
        'Secured ~$14,000 from the Interdisciplinary Innovations Fund (IIF) for Make Mizzou to 3D-model campus buildings and print tactile braille/text campus maps for blind and visually impaired students',
        'Secured ~$12,000 from the IIF to launch Print Anything @ Mizzou (2016), a student-run campus library 3D-printing service for students and faculty, serving as Project Manager and hiring/overseeing 5 student staff',
        'Designed and assembled 3D-printed assistive devices (prosthetics with universal multi-function interfaces, replacement limbs, and tools) for adults, children, and animals in the local community',
        'Designed and constructed an extra-large (1 cubic meter build volume) FDM 3D printer for club projects'
      ]
    },
    {
      id: 'prior-role-osureu',
      title: 'Robots in the Real-World NSF REU — Oregon State University',
      period: 'Summer 2015',
      location: 'Corvallis, OR',
      category: 'Research & Teaching',
      accent: 'blue',
      defaultOpen: true,
      bullets: [
        'Designed and fabricated an array of soft strain gauges from silicone and liquid Gallium-Indium (eGa-In) to measure material stiffness as a diagnostic tool for creating 4D models of limb extremities',
        'Targeted personalized 3D-printed prosthetic sockets/orthotics, wearable electronics, and biologically inspired systems'
      ]
    },
    {
      id: 'prior-role-hughes',
      title: 'Hughes Undergraduate Research Fellow — University of Missouri',
      period: 'Summer 2014 – Spring 2015',
      location: 'Columbia, MO',
      category: 'Research & Teaching',
      accent: 'gold',
      defaultOpen: true,
      bullets: [
        'Developed a method for measuring small-mammal kinematics using GoPro cameras, 3D motion capture, and scientific rotoscoping (Mathematics in the Life Sciences Fellowship)',
        'Analyzed discrepancies in mouse gait behavior before and after a week of intensive exercise'
      ]
    }
  ]
};
