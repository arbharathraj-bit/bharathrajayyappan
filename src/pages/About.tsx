import { Link } from 'react-router-dom';
import { ArrowRight, Dna, FlaskConical, Leaf, Rocket } from 'lucide-react';
import { Container, Card, PageHeader, SectionTitle } from '../components/ui';

const facts = [
  { label: 'Based in', value: 'Kaunas, Lithuania' },
  { label: 'Nationality', value: 'Indian' },
  { label: 'Born', value: 'June 21, 2003' },
];

const education = [
  { degree: "Master's student", school: 'Kaunas University of Technology' },
  { degree: 'Biotechnology graduate', school: 'Vels University' },
];

const focusAreas = [
  {
    icon: FlaskConical,
    title: 'Genetic engineering',
    text: 'Developing modified microorganisms for environmental applications.',
  },
  {
    icon: Dna,
    title: 'Bioinformatics',
    text: 'Building AI and cloud tools for computational biology at BioBrigade.',
  },
  {
    icon: Leaf,
    title: 'Environmental solutions',
    text: 'Creating sustainable biotechnology for pollution control.',
  },
  {
    icon: Rocket,
    title: 'Innovation & entrepreneurship',
    text: 'Translating research into viable commercial solutions.',
  },
];

const About = () => (
  <>
    <PageHeader
      eyebrow="About"
      title="Biotechnology, research and building"
      lead="Biotechnology researcher dedicated to solving environmental challenges through genetic engineering and bioinformatics."
    />

    <Container className="space-y-16">
      {/* Bio */}
      <div className="grid lg:grid-cols-[280px_1fr] gap-10 items-start">
        <img
          src="/profile.jpg"
          alt="Portrait of Bharathraj Ayyappan"
          className="w-56 lg:w-full aspect-[4/5] object-cover object-top rounded-2xl border border-slate-200"
        />
        <div>
          <div className="space-y-4 text-lg text-slate-600 leading-relaxed">
            <p>
              I am Bharathraj Ayyappan, a Biotechnology graduate from Vels University and a Master's student at Kaunas
              University of Technology. My interests span molecular biology, genetic engineering, bioinformatics and
              sustainable biotechnology, with project experience in plastic biodegradation and bio-carbon capture.
            </p>
            <p>
              I founded{' '}
              <a href="https://biobrigade.in" target="_blank" rel="noopener noreferrer" className="font-medium text-emerald-700 hover:underline underline-offset-2">
                BioBrigade
              </a>
              , an AI and cloud bioinformatics startup whose ventures include BioPipeline, RGNav and Bio Carbon
              Capturing.
            </p>
            <p>
              Skilled in both wet lab techniques and computational tools, I combine research with creativity as a
              semi-professional footballer, photographer and video editor.
            </p>
          </div>
          <Link to="/projects" className="mt-6 inline-flex items-center gap-1 font-semibold text-emerald-700 hover:text-emerald-800">
            See my projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Facts */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">Education</h3>
          <ul className="space-y-4">
            {education.map((item) => (
              <li key={item.school}>
                <p className="font-semibold text-slate-900">{item.school}</p>
                <p className="text-sm text-slate-600">{item.degree}</p>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">Personal</h3>
          <dl className="space-y-3">
            {facts.map((fact) => (
              <div key={fact.label} className="flex justify-between gap-4 text-sm">
                <dt className="text-slate-500">{fact.label}</dt>
                <dd className="font-medium text-slate-900 text-right">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Card>
        <Card className="p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">Languages</h3>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="font-medium text-slate-900">Tamil</dt>
              <dd className="text-slate-600">Mother tongue</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="font-medium text-slate-900">English</dt>
              <dd className="text-slate-600">C1 · Proficient</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-slate-500 leading-relaxed">
            English C1 in listening, reading, spoken production and spoken interaction.
          </p>
        </Card>
      </div>

      {/* Focus */}
      <section>
        <SectionTitle title="Current focus" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {focusAreas.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="p-6">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 grid place-items-center">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">{title}</h3>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">{text}</p>
            </Card>
          ))}
        </div>
      </section>
    </Container>
  </>
);

export default About;
