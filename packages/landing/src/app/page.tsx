import type { Metadata, NextPage } from 'next';
import type { FC } from 'react';
import CTA from '@/components/molecules/CTA';
import Features from '@/components/molecules/Features';
import Hero from '@/components/molecules/Hero';
import SectionHead from '@/components/molecules/SectionHead';
import Terminal from '@/components/molecules/Terminal';
import {
  PiBracketsCurly,
  PiCamera,
  PiDatabase,
  PiExport,
  PiHandWaving,
  PiLightning,
} from 'react-icons/pi';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const GITHUB = 'https://github.com/hieudoanm/signers';

const PIPELINE_LINES = [
  '$ uv run extract        # dataset/*.jpg → landmarks.csv',
  '  24 labels · 21 landmarks · 123 features per sign',
  '$ uv run train          # landmarks.csv → sign_model.pkl',
  '  RandomForest · 24 classes · stratified split',
  '$ uv run convert        # sign_model.pkl → model.onnx',
  '  skl2onnx · runtime-agnostic inference',
  '$ uv run test           # webcam → live letter predictions',
];

const FEATURES = [
  {
    icon: PiHandWaving,
    title: 'MediaPipe landmarks',
    body: 'Each sign is reduced to 21 hand landmarks — wrist-normalised coordinates plus bone vectors — so the classifier sees pose, not pixels.',
  },
  {
    icon: PiDatabase,
    title: 'One dataset contract, two languages',
    body: 'packages/data ships the same labels, feature layout and CSV schema in Python and Rust, so the extraction, training and inference sides can never drift apart.',
  },
  {
    icon: PiExport,
    title: 'ONNX export',
    body: 'The trained sklearn model converts to ONNX, so inference runs anywhere — desktop, browser, or edge — without the Python stack.',
  },
  {
    icon: PiCamera,
    title: 'Realtime webcam inference',
    body: 'The test stage streams webcam frames through MediaPipe and the exported model, showing the predicted letter live.',
  },
  {
    icon: PiBracketsCurly,
    title: 'Fully local',
    body: 'No cloud API, no video leaves the machine. Frames are processed on-device and only landmark features are stored.',
  },
  {
    icon: PiLightning,
    title: 'Fast to iterate',
    body: 'A RandomForest on 123 features trains in seconds, so experimenting with labels, augmentation or model choice is cheap.',
  },
];

const StepCard: FC<{ title: string; body: string; snippet: string; index: number }> = ({
  title,
  body,
  snippet,
  index,
}) => (
  <article className="card border-base-300 bg-base-100 rounded-2xl border p-6">
    <span className="text-accent mb-2 block font-mono text-sm font-semibold">
      {String(index + 1).padStart(2, '0')}
    </span>
    <h3 className="text-base-content m-0 mb-2 text-lg font-bold">{title}</h3>
    <p className="text-base-content/60 text-sm">{body}</p>
    <code className="border-base-300 bg-base-200 text-base-content/60 mt-4 block overflow-x-auto rounded-lg border px-3 py-2 font-mono text-xs">
      {snippet}
    </code>
  </article>
);

const STEPS = [
  {
    title: 'Extract landmarks',
    body: 'Every JPG in the ASL alphabet dataset runs through MediaPipe Hands. The 21 landmarks are wrist-normalised and bone vectors are appended — 123 numbers per image.',
    snippet: 'dataset/{A..Y}/*.jpg → landmarks.csv',
  },
  {
    title: 'Train the classifier',
    body: 'A RandomForest learns the letter boundaries in feature space. Stratified split keeps every letter represented in train and test.',
    snippet: 'landmarks.csv → sign_model.pkl',
  },
  {
    title: 'Convert & infer',
    body: 'skl2onnx exports the model for any ONNX runtime; the webcam stage pipes live landmarks into it for realtime letter readout.',
    snippet: 'sign_model.pkl → model.onnx → cv2.VideoCapture(0)',
  },
];

const HomePage: NextPage = () => (
  <main>
    <Hero
      title="Fingerspell ASL, offline."
      description="An open-source American Sign Language alphabet recogniser — hand landmarks in, letter predictions out, with the dataset contract shared between Python and Rust."
      primary={{ label: 'View on GitHub', href: GITHUB, external: true }}
      secondary={{ label: 'How it works', href: '#how-it-works' }}
      stats={[
        { value: '24', label: 'ASL letters (static signs)' },
        { value: '123', label: 'features per sign' },
        { value: '2', label: 'languages for the data contract' },
      ]}>
      <Terminal lines={PIPELINE_LINES} />
    </Hero>

    <Features
      title="Built for sign-language recognition"
      description="A small, auditable pipeline from webcam frames to letter predictions — every stage is a separate package you can run or replace."
      features={FEATURES}
    />

    <section id="how-it-works" className="bg-base-200 py-20">
      <div className="mx-auto w-full max-w-6xl px-5">
        <SectionHead
          title="How this repo works"
          description="Four stages, one dataset contract — extract, train, test, convert."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <StepCard key={step.title} {...step} index={i} />
          ))}
        </div>
      </div>
    </section>

    <CTA
      title="Star the repo, break a sign."
      description="Contributions welcome — new labels, better features, or a Rust inference path are all fair game."
      primary={{ label: 'View source', href: GITHUB, external: true }}
      secondary={{
        label: 'Dataset contract',
        href: `${GITHUB}/tree/master/packages/data`,
        external: true,
      }}
    />
  </main>
);

export default HomePage;
