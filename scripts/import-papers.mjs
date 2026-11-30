// One-time import: CV bibliography + old site's publications.json -> src/content/papers/*.md
// Usage: node scripts/import-papers.mjs <cv_publications.bib> <old publications.json>
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import * as yaml from 'js-yaml';
import { parseBib, latexToText, shortName, cleanBibtex } from './bib.mjs';

const [bibPath, oldPath] = process.argv.slice(2);
const entries = parseBib(readFileSync(bibPath, 'utf8'));
const old = JSON.parse(readFileSync(oldPath, 'utf8'));
const dois = JSON.parse(readFileSync(new URL('./data/dois.json', import.meta.url)));

// bib key -> [slug, old record name, venueShort]
const MAP = {
  Rodriguez2013: ['bipedal-gait-model', 'UnderactuatedBipedalGait', 'COBEM 2013'],
  Bloesch2014: ['kinect-v2-evaluation', 'EvaluationKinectV2', 'ICAR 2015'],
  Werner2016: ['multi-contact-planning', 'MultiContactMotionPlanning', 'IROS 2016'],
  'Ficht2018Grown-up': ['robocup-2017-adultsize', 'RoboCup2018Adult', 'RoboCup 2017'],
  Rodriguez2018Advanced: ['robocup-2017-teensize', 'RoboCup2018Teen', 'RoboCup 2017'],
  Rodriguez2018Transferring: ['grasp-transfer', 'ShapeSpaceRegistration', 'ICRA 2018'],
  Rodriguez2018: ['functional-grasp-transfer', 'AccumulateGraspingKnowledge', 'RA-L 2018'],
  Rodriguez2018Combining: ['bayesian-gait-optimization', 'BayesianGaitOptimization', 'RoboCup Symposium 2018'],
  Klamt2018Supervised: ['centauro-supervised-autonomy', 'SupervisedCentauro', 'IROS 2018'],
  Schwarz2018Team: ['mbzirc-2017', 'MBZIRC_2017_Winners', 'JFR 2018'],
  Pavlichenko2018: ['dual-arm-manipulation', 'BimanualManipulation', 'Humanoids 2018'],
  Ficht2018: ['nimbro-op2x', 'NimbRo_OP2X', 'Humanoids 2018'],
  Rodriguez2018Synergies: ['postural-synergies', 'LearningSynergies', 'Humanoids 2018'],
  Klamt2019Remote: ['centauro-telepresence', 'Centauro_intermediate', 'JFR 2019'],
  Pavlichenko2019Autonomous: ['bimanual-regrasping', 'Regrasping', 'Humanoids 2019'],
  Farazi2019NimbRo: ['robocup-2018-adultsize', 'RoboCup2019Winner', 'RoboCup 2018'],
  Klamt2019Flexible: ['centauro-final-evaluation', 'Centauro_final', 'RAM 2019'],
  'Schleich2019Real-Time': ['footstep-planning', 'FootstepPlanning', 'Humanoids 2019 LBR'],
  Rodriguez2019RoboCup: ['robocup-2019-adultsize', 'RoboCup2020Winner', 'RoboCup 2019'],
  ficht_op2x_2020: ['nimbro-op2x-ijhr', 'OP2X_IJHR', 'IJHR 2020'],
  Rodriguez2020: ['deepcpd', 'DeepCPD', 'IROS 2020'],
  Rodriguez2021a: ['mapless-navigation', 'NimbRoDreamer', 'IROS 2021'],
  Rodriguez2021b: ['deepwalk', 'DeepWalk', 'ICRA 2021'],
  Rodriguez2022: ['part-based-registration', null, 'VISAPP 2022'],
  Hosseini2022: ['driving-stepping-state-estimation', null, 'IRC 2022'],
  Hosseini2023: ['wheeled-legged-jumping', null, 'IROS 2023'],
  Kumar2023: ['multi-robot-pick-and-place', null, 'US Patent App. 2024'],
};

// Items not on the old site: abstracts verified from the papers/patent themselves.
const NEW = {
  Rodriguez2022: {
    image: '/papers/part-based-registration/figure.jpg',
    teaser: '/papers/part-based-registration/teaser.jpg',
    year: 2022,
    pdf: 'https://www.ais.uni-bonn.de/papers/VISAPP_2022_Rodriguez.pdf',
    award: 'Best Poster Award',
    abstract:
      'In this paper, we propose a novel approach for registering objects in a non-rigid manner based on decomposed parts of an object category. By performing part-based registration, the deforming points match better local geometric structures of the observed instance. Moreover, the knowledge acquired of an object part can be transferred to different object categories that share the same decomposed part. This is possible because the registration is based on a learned latent space that encodes typical geometrical variations of each part independently. We evaluate our approach extensively on different object categories and demonstrate its robustness against outliers, noise and misalignments of the object pose.',
  },
  Hosseini2022: {
    image: '/papers/driving-stepping-state-estimation/figure.jpg',
    teaser: '/papers/driving-stepping-state-estimation/teaser.jpg',
    year: 2022,
    pdf: 'https://www.ais.uni-bonn.de/papers/IRC_2022_Hosseini.pdf',
    award: 'Best Paper Award',
    links: [{ label: 'arXiv', url: 'https://arxiv.org/abs/2211.11390' }],
    abstract:
      'Fast and versatile locomotion can be achieved with wheeled quadruped robots that drive quickly on flat terrain, but are also able to overcome challenging terrain by adapting their body pose and by making steps. In this paper, we present a state estimation approach for four-legged robots with non-steerable wheels that enables hybrid driving-stepping locomotion capabilities. We formulate a Kalman Filter (KF) for state estimation that integrates driven wheels into the filter equations and estimates the robot state (position and velocity) as well as the contribution of driving with wheels to the above state. Our estimation approach allows us to use the control framework of the Mini Cheetah quadruped robot with minor modifications. We tested our approach on this robot that we augmented with actively driven wheels in simulation and in the real world.',
  },
  Hosseini2023: {
    image: '/papers/wheeled-legged-jumping/figure.jpg',
    teaser: '/papers/wheeled-legged-jumping/teaser.jpg',
    year: 2023,
    pdf: 'https://www.ais.uni-bonn.de/papers/IROS_2023_Hosseini.pdf',
    links: [{ label: 'Project page', url: 'https://www.ais.uni-bonn.de/~hosseini/iros2023' }],
    abstract:
      'Hybrid wheeled-legged quadrupeds have the potential to navigate challenging terrain with agility and speed and over long distances. However, obstacles can impede their progress by requiring the robots to either slow down to step over obstacles or modify their path to circumvent the obstacles. We propose a motion optimization framework for quadruped robots that incorporates non-steerable wheels and dynamic jumps, enabling them to perform hybrid wheeled-legged locomotion while overcoming obstacles without slowing down. Our approach involves a model predictive controller that uses a time-varying rigid body dynamics model of the robot, including legs and wheels, to track dynamic motions such as jumping. We also introduce a method for driving with minimal leg swings to reduce energy consumption by sparing the effort involved in lifting the wheels. Our method was tested successfully on the wheeled Mini Cheetah and the Unitree AlienGo robots.',
  },
  Kumar2023: {
    year: 2024,
    venue: 'US Patent Application 18/393,504 (US 2024/0228191 A1), Dexterity, Inc.',
    links: [{ label: 'Google Patents', url: 'https://patents.google.com/patent/US20240228191A1/en' }],
    abstract:
      'A robotic system receives from a first agent included in a plurality of robotically controlled agents a request to be provided a motion plan to perform a first pick and place task assigned to the first agent. A first motion plan is determined for the first agent, including by taking into consideration a second motion plan associated with a second agent included in the plurality of robotically controlled agents to perform a second pick and place task assigned to the second agent, at least in part by considering a swept volume associated with at least a remaining uncompleted portion of the second motion plan as an obstacle with which the first agent will not collide while implementing the first motion plan.',
  },
};

// Awards per the CV (old-site wording for the finalists is replaced by CV wording).
const AWARDS = {
  Bloesch2014: 'Finalist, Best Student Paper Award',
  Rodriguez2018Combining: 'Finalist, Best Scientific Contribution Paper Award',
};
const EXTRA_DOIS = { Bloesch2014: '10.1109/ICAR.2015.7251485', Werner2016: '10.1109/IROS.2016.7759840' };
const FEATURED = new Set(['Rodriguez2021b', 'Rodriguez2021a', 'Rodriguez2018Transferring', 'Rodriguez2019RoboCup']);

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const ytId = (url) => url.match(/(?:embed\/|v=|youtu\.be\/)([\w-]{11})/)?.[1];
const fixUrl = (u) => u?.replace(/^http:\/\/(www\.)?ais\.uni-bonn\.de/, 'https://www.ais.uni-bonn.de');

const OUT = 'src/content/papers';
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

for (const e of entries) {
  const spec = MAP[e.key];
  if (!spec) throw new Error(`No slug for bib key ${e.key}`);
  const [slug, oldName, venueShort] = spec;
  const f = e.fields;
  const title = latexToText(f.title);
  const rec = oldName ? old.find((r) => r.name === oldName) : null;
  if (oldName && !rec) throw new Error(`Old record ${oldName} not found`);
  if (rec && norm(rec.title).slice(0, 25) !== norm(title).slice(0, 25)) {
    throw new Error(`Title mismatch for ${e.key}: "${rec.title}" vs "${title}"`);
  }
  const extra = NEW[e.key] ?? {};
  const type =
    e.type === 'patent' ? 'patent' : e.type === 'article' ? 'journal' : /Late Breaking/i.test(f.booktitle ?? '') ? 'workshop' : 'conference';
  const doi = dois[e.key] ?? EXTRA_DOIS[e.key];

  const data = {
    title,
    authors: f.author.split(/\s+and\s+/).map(shortName),
    venue: extra.venue ?? latexToText(f.booktitle ?? f.journal ?? ''),
    venueShort,
    year: Number(f.year ?? extra.year),
    type,
  };
  const award = AWARDS[e.key] ?? extra.award;
  if (award) data.award = award;
  const pdf = extra.pdf ?? fixUrl(rec?.file);
  if (pdf) data.pdf = pdf;
  if (doi) data.doi = doi;
  if (extra.links) data.links = extra.links;
  const image = rec?.image ?? extra.image;
  const teaser = rec?.teaser ?? extra.teaser;
  if (image) data.image = image;
  if (teaser) data.teaser = teaser;
  for (const v of rec?.videos ?? []) {
    const isTalk = /talk/i.test(v.file);
    const m = v.url ? { youtube: ytId(v.file) } : { file: v.file };
    if (isTalk) data.talk = { ...data.talk, ...m };
    else data.video = { ...data.video, ...m };
  }
  if (FEATURED.has(e.key)) data.featured = true;
  data.bibtex = cleanBibtex(e.raw, doi ? { doi } : {});

  const abstract = (extra.abstract ?? rec?.abstract ?? '').replace(/\s+/g, ' ').trim();
  const fm = yaml.dump(data, { lineWidth: 100, noRefs: true });
  writeFileSync(`${OUT}/${slug}.md`, `---\n${fm}---\n\n${abstract}\n`);
}
console.log(`Wrote ${entries.length} papers to ${OUT}`);
