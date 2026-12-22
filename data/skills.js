/**
 * Tech Competencies & Skills Data
 * -------------------------------
 * Add or edit skill categories below. Tags make skills easy to scan and search.
 */
window.SITE_DATA = window.SITE_DATA || {};

window.SITE_DATA.skills = [
  {
    code: '01',
    title: 'CAD, 3D Printing & FEA Simulation',
    accent: 'teal',
    description: '10+ years of CAD, 3D printing, FEA/simulation, using COMSOL, Ansys, Solidworks, Fusion360, Onshape, Blender, Maya, and Sketchup',
    tags: ['COMSOL', 'Ansys', 'SolidWorks', 'Fusion 360', 'Onshape', 'Blender', 'Maya', 'SketchUp', '3D Printing', 'FEA']
  },
  {
    code: '02',
    title: 'Silicone Molding & Polymer Manufacturing',
    accent: 'teal',
    description: 'Extensive silicone molding (8+ years) and resin/polymer manufacturing experience',
    bullets: [
      '4+ Years mold design and post-processing for cast resin components'
    ],
    tags: ['Silicone Molding', 'Cast Resin', 'Polymer Manufacturing', 'Mold Design']
  },
  {
    code: '03',
    title: 'Programming Languages, Simulation & AI Toolsets',
    accent: 'blue',
    spanFull: true,
    description: 'Programming Languages and Environments: Python, MATLAB, C++ (Arduino), HTML, Javascript, CSS, R, MuJoCo, VSCode, ROS',
    bullets: [
      'Familiar with use of AI toolsets for image and code generation, as well as cross-language code conversion'
    ],
    tags: ['Python', 'MATLAB', 'C++', 'JavaScript', 'HTML/CSS', 'R', 'MuJoCo', 'ROS', 'VSCode', 'AI Toolsets']
  },
  {
    code: '04',
    title: 'Operating Systems, Embedded & Robotics Hardware',
    accent: 'blue',
    description: 'Experienced with Windows, Linux, Git, Raspberry Pi, Arduino as well as numerous robotics hardware, sensors, and hardware interfaces',
    tags: ['Linux', 'Windows', 'Git', 'Raspberry Pi', 'Arduino', 'Sensors', 'Hardware Interfaces']
  },
  {
    code: '05',
    title: 'Electronics & PCB Layout',
    accent: 'gold',
    description: 'Extensive soldering experience, and familiar with PCB layout and design (KiCad, Eagle)',
    tags: ['Soldering', 'KiCad', 'Eagle', 'PCB Layout']
  },
  {
    code: '06',
    title: 'CNC, Laser & Water Jet Fabrication',
    accent: 'gold',
    description: 'Familiar with various CNC and Laser/Water Jet cutting fabrication workflows',
    tags: ['CNC', 'Laser Cutting', 'Water Jet']
  },
  {
    code: '07',
    title: 'Raster & Vector Technical Graphics',
    accent: 'teal',
    description: 'Proficient with both raster and vector format image editing softwares (GIMP, Inkscape)',
    tags: ['GIMP', 'Inkscape', 'Technical Graphics']
  },
  {
    code: '08',
    title: 'AI-Assisted & Agentic Software Engineering',
    accent: 'blue',
    spanFull: true,
    description: 'Proficient with agentic programming, orchestrating autonomous CLI coding agents and AI-augmented pipelines across multi-language full-stack and embedded codebases.',
    bullets: [
      'Agentic Coding Workflows: Orchestrating autonomous CLI-based coding agents (e.g., Claude Code, Antigravity) and LLM-assisted IDEs to accelerate multi-language development, refactoring, and automated testing.',
      'AI-Augmented Full-Stack Development: Leveraging generative AI pipelines to rapidly prototype, debug, and optimize production codebases across diverse languages and runtime environments.',
      'Prompt Engineering & Context Management: Designing structured prompts, system constraints, and iterative feedback loops to guide LLM agents through complex architectural, algorithmic, and embedded-systems tasks.'
    ],
    tags: ['Agentic Coding', 'Claude Code', 'Antigravity', 'LLM-Assisted IDEs', 'Prompt Engineering', 'AI Full-Stack', 'Automated Testing']
  },
  {
    code: '09',
    title: 'Web-Based Simulation, 3D Graphics & Performance',
    accent: 'teal',
    description: 'Engineering low-latency, interactive browser-based 3D visualization, CAD/mesh rendering, and hardware simulation interfaces.',
    bullets: [
      'High-Performance Web Simulation Interfaces: Building low-latency, interactive browser-based visualization and control dashboards for physics simulation, robotics, and hardware telemetry.',
      'Real-Time 3D Web Rendering: Developing client-side 3D modeling, spatial visualization, and CAD/mesh rendering pipelines using modern web graphics and compute standards.',
      'Frontend/Backend Compute Optimization: Engineering performant web architectures capable of handling high-frequency simulation state updates, large 3D assets, and responsive user controls.'
    ],
    tags: ['Web Simulation', 'Real-Time 3D', 'CAD/Mesh Rendering', 'Telemetry Dashboards', 'Compute Optimization']
  },
  {
    code: '10',
    title: 'Sim-to-Real, Firmware & Closed-Loop Hardware Integration',
    accent: 'gold',
    description: 'Bridging digital physics simulations, embedded firmware, and physical hardware into unified, bidirectional validation and control workflows.',
    bullets: [
      'Closed-Loop Sim-to-Real Pipeline: Bridging digital physics simulations, embedded firmware, and physical hardware into a unified, bidirectional validation workflow.',
      'Hardware-in-the-Loop (HIL) & Software-in-the-Loop (SIL): Executing end-to-end simulation-to-firmware-to-hardware testing to verify control logic, actuator behavior, and system dynamics prior to field deployment.',
      'Embedded Firmware Development: Programming and iterating on microcontroller/embedded code to drive physical actuators, parse timing-critical commands, and interface with hardware peripherals.',
      'Sensor Fusion & Feedback Telemetry: Closing the control loop by ingesting real-world sensor streams back into software and simulation environments for state estimation, system identification, and model calibration.'
    ],
    tags: ['Sim-to-Real', 'HIL / SIL', 'Embedded Firmware', 'Sensor Fusion', 'Feedback Telemetry', 'System Identification']
  }
];
