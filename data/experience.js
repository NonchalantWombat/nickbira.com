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
  featuredRole: {
    id: 'fleet-robotics',
    company: 'Fleet Robotics',
    role: 'Principle Research and Development Engineer (Previously Senior Robotics and Magnetics Analytical Engineer)',
    dates: 'March 2024 – Present',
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
      'Performed extensive FEA using COMSOL Multi-Physics simulations (AC/DC) to deliver predictive solutions for remote robotics performing ship hull inspections',
      'Coordinated with manufacturers and assembled and tested electromechanical assemblies',
      'Team lead for the design and simulation of custom magnetic robotic hardware, achieving over <strong>400% improvement in adhesion performance</strong> over initial designs',
      'Developed a fully parameterized and accurate physics-based simulation environment for the product to de-risk software development in parallel with hardware maturation (Python, MuJoCo, Unity)',
      'Managed rapid prototyping facilities including multiple 3D printers and laser cutters',
      'Diagnosed electromechanical systems failures and collaborated with global sourcing partners to navigate changing trade conditions',
      'Oversaw compliance with ITAR and EAR export regulations',
      'Co-authored multiple SBIR (federal and Navy) and industry grants for electromagnetic hardware R&D',
      'Served as the company EH&S officer, managing hazardous materials and safety protocols in BSL-1 labs'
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
          'Built and maintained MuJoCo simulation environments including steel-wall and animated ship-hull environments.',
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
          'Designed, maintained, and upgraded specialized test systems including the EPM Stomper, EPM Slipper, Shimadzu calibration tester, linear-actuator dynamometer, EPM test machine, pressure-cycling systems, and associated electromechanical fixtures.',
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
          'Managed day-to-day readiness of FDM and resin additive-manufacturing equipment used for engineering development.',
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
          'Managed and mentored interns and technicians, including scheduling, project direction, technical training, experimental methods, tool use, and data-collection best practices.',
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
        'Independently managed soft robotics system development for education and translational applications',
        'Co-taught a rapid hardware product development course for Harvard MBA students',
        'Wrote multiple federal and private grants',
        'Coordinated with key stakeholders for educational product adoption',
        'Led multiple teams and mentored 7 students across multiple experience levels',
        'Participated in regional NSF I-Corps training at MIT (Spring 2023)'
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
        'Researched soft robotics and novel actuator design',
        'Taught undergraduate engineering courses',
        'Developed unique hardware testing apparatus'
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
        'Manufactured resin-cast components and custom 3D prints',
        'Managed product lifecycle from design to customer delivery',
        'Created high fidelity 3D visual renders for grant applications'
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
        'Developed wearable VR devices integrating compliant materials and 3D printing'
      ]
    },
    {
      id: 'prior-role-capstone',
      title: 'Senior Capstone/Coursework — University of Missouri',
      period: 'April 2017',
      location: 'Columbia, MO',
      category: 'Engineering',
      accent: 'teal',
      defaultOpen: true,
      summary: 'Developed base components and created a GUI interface through LabVIEW'
    },
    {
      id: 'prior-role-amgen',
      title: 'Amgen Scholar Summer Research Program — MIT',
      period: 'Summer 2016',
      location: 'Cambridge, MA',
      category: 'Research & Teaching',
      accent: 'blue',
      defaultOpen: true,
      summary: 'Analyzed imaging sites and toured the Amgen facilities'
    },
    {
      id: 'prior-role-stemta',
      title: 'STEM Education Lab Teaching Assistant — University of Missouri',
      period: '2016 – 2017',
      location: 'Columbia, MO',
      category: 'Research & Teaching',
      accent: 'gold',
      defaultOpen: true,
      summary: 'Facilitated learning opportunities in additive manufacturing'
    },
    {
      id: 'prior-role-3dclub',
      title: '3D Printing Club Leadership — University of Missouri',
      period: '2015 – 2017',
      location: 'Columbia, MO',
      category: 'Leadership',
      accent: 'teal',
      defaultOpen: true,
      summary: 'Built a large-format FDM printer and led club projects'
    },
    {
      id: 'prior-role-osureu',
      title: 'Robots in the Real-World NSF REU — Oregon State University',
      period: 'Summer 2015',
      location: 'Corvallis, OR',
      category: 'Research & Teaching',
      accent: 'blue',
      defaultOpen: true,
      summary: 'Developed diagnostic tools for 4D prosthetic models'
    },
    {
      id: 'prior-role-hughes',
      title: 'Hughes Undergraduate Research Fellow — University of Missouri',
      period: 'Summer 2014',
      location: 'Columbia, MO',
      category: 'Research & Teaching',
      accent: 'gold',
      defaultOpen: true,
      summary: 'Analyzed gait behavior discrepancies in mice'
    }
  ]
};
