// Everything here is taken from Diego's CV. Keep it to public, CV-level information.

export const person = {
  name: 'Diego Rodriguez',
  suffix: 'Ph.D.',
  role: 'Staff Robotics Engineer',
  location: 'San Francisco Bay Area',
  focus: 'Robot manipulation · Deep reinforcement learning · 3D perception · Humanoid robots',
  summary:
    'I design and build robotic systems, from the first research idea to robots that work in production. At Dexterity, I have built the autonomy of logistics manipulation robots: first the grasp planning, motion planning and trajectory optimization stack that moves them, then the deep reinforcement learning policies and transformer-based 3D perception that decide what they do. Before that, I spent six years in humanoid robotics research and led the team that won the RoboCup humanoid league three years in a row.',
  email: 'diarodriguezva@gmail.com',
  links: {
    scholar: 'https://scholar.google.com/citations?user=Ak03SKAAAAAJ',
    linkedin: 'https://www.linkedin.com/in/dr-diego-rodriguez',
  },
};

export const industry = {
  company: 'Dexterity, Inc.',
  url: 'https://www.dexterity.ai',
  period: 'May 2022 – present',
  roles: [
    { title: 'Staff Robotics Engineer', period: 'since Jun 2026' },
    { title: 'Senior Robotics Engineer', period: 'Apr 2024 – May 2026' },
    { title: 'Robotics Control Researcher', period: 'May 2022 – Mar 2024' },
  ],
  intro:
    'Full-stack autonomous manipulation for logistics robots: truck loading and unloading and air cargo, spanning perception, decision making and motion generation.',
  bullets: [
    'Led cross-functional projects from research prototype to deployment on robot fleets at customer sites.',
    'Created the full grasp planning, motion planning and trajectory optimization stack that generates the robots’ motions.',
    'Developed a deep reinforcement learning policy for robotic packing: massively parallel GPU simulation, a transformer actor-critic trained with PPO, evaluation in an independent physics simulator, and deployment on the real robots.',
    'Developed a transformer-based multi-view 3D perception model that fuses detections from several RGB-D cameras into a consistent set of objects, running in real time on the robot.',
    'Developed a learned vision-based policy that decides which object to manipulate next in cluttered, partially collapsed scenes.',
  ],
  skills: ['Deep RL', 'Transformers', '3D Perception', 'Motion Planning', 'Grasp Planning', 'Trajectory Optimization', 'C++', 'Python'],
  videos: [
    { id: 'upHFSRLDtXI', title: 'Mech in Motion: real-time thinking, precision stacking and problem solving' },
    { id: 'cNbGmvtKjuM', title: 'Introducing Mech' },
    { id: 'UCvhvibpInY', title: 'Getting to 99% with Physical AI' },
  ],
  shorts: [
    { id: '7SpSg8ZKKbM', title: 'Never been picked before. Beyond spec. No sweat.' },
    { id: 'HRluskVL1pw', title: "We're here to give your warehouse a hand" },
  ],
  patentSlug: 'multi-robot-pick-and-place',
};

export const research = [
  {
    title: 'Research Scientist, Autonomous Intelligent Systems Lab, University of Bonn',
    period: 'Nov 2016 – Aug 2021',
  },
  { title: 'Research Assistant, German Aerospace Center (DLR)', period: 'Mar 2015 – Mar 2016 · Mar 2012 – Jul 2012' },
];

export const highlights = [
  {
    title: 'Omnidirectional bipedal walking with deep RL',
    text: 'A single policy that walks in any direction, learned with a velocity curriculum and transferred from simulation to a real adult-size humanoid.',
    media: { loop: '/media/deepwalk.mp4' },
    papers: ['deepwalk'],
  },
  {
    title: 'Mapless humanoid navigation',
    text: 'Model-based RL that plans in a learned latent space from RGB images and the robot’s own state, on the NimbRo-OP2X humanoid.',
    media: { loop: '/media/navigation.mp4' },
    papers: ['mapless-navigation'],
  },
  {
    title: 'Transferring grasping skills to novel objects',
    text: 'Learned shape spaces register known objects onto new instances of a category, carrying functional grasps over to multi-fingered hands and dual-arm robots.',
    media: { loop: '/media/grasping.mp4' },
    papers: ['grasp-transfer', 'functional-grasp-transfer', 'postural-synergies'],
  },
  {
    title: 'RoboCup world champion, 2017–2019',
    text: 'Led team NimbRo to three consecutive Humanoid AdultSize titles; responsible for behavior planning, walking and kicking.',
    media: { youtube: 'ITe-seb4PsA' },
    papers: ['robocup-2019-adultsize', 'robocup-2018-adultsize', 'robocup-2017-adultsize'],
  },
];

export const awards = [
  { year: '2022', text: 'Best Paper Award, IEEE International Conference on Robotic Computing (IRC)', paper: 'driving-stepping-state-estimation' },
  { year: '2022', text: 'Best Poster Award, International Conference on Computer Vision Theory and Applications (VISAPP)', paper: 'part-based-registration' },
  { year: '2017–2019', text: 'RoboCup World Champion, Humanoid League AdultSize, three consecutive years; Best Humanoid Award 2018 and 2019; 1st place TeenSize 2017' },
  { year: '2018', text: 'Finalist, Best Scientific Contribution Paper Award, RoboCup International Symposium', paper: 'bayesian-gait-optimization' },
  { year: '2017', text: '1st place, Grand Challenge and UGV Challenge, Mohamed Bin Zayed International Robotics Challenge (MBZIRC)', paper: 'mbzirc-2017' },
  { year: '2015', text: 'Finalist, Best Student Paper Award, International Conference on Advanced Robotics (ICAR)', paper: 'kinect-v2-evaluation' },
];

export const education = [
  { degree: 'Ph.D. in Computer Science (magna cum laude)', school: 'University of Bonn, Germany', period: '2016 – 2021', note: 'Autonomous Intelligent Systems Lab, advisor Prof. Sven Behnke' },
  { degree: 'M.Sc. in Robotics, Intelligence and Cognition', school: 'Technical University of Munich, Germany', period: '2013 – 2015', note: 'Semester abroad at ETH Zurich' },
  { degree: 'B.Sc. in Mechatronics Engineering', school: 'National University of Colombia', period: '2008 – 2013', note: 'Graduated with honors; exchange year at TU Munich' },
];
