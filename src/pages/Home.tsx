import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin, Mail } from 'lucide-react';
import { Container, Card, SectionTitle, StatusBadge } from '../components/ui';
import { ventures } from '../data/ventures';
import { bioBrigade, contact } from '../data/profile';

const highlights = [
  {
    date: 'November 2024',
    title: 'FUTUREPRENEUR 2024',
    text: 'Pitched Bio Carbon Capturing, a BioBrigade venture, at FUTUREPRENEUR 2024 by TN Chamber Madurai.',
  },
  {
    date: 'October 2024',
    title: 'GENESIS 24 & BIOCIENCIA 2024',
    text: 'Presented research on plastic biodegradation using genetically modified Pseudomonas aeruginosa.',
  },
  {
    date: 'January 2025',
    title: 'MATLAB for Lifescience',
    text: 'Attended the "Unlocking Bioengineering Potential" workshop by ARK INFOSOLUTIONS.',
  },
];

const Home = () => (
  <>
    {/* Hero */}
    <section className="pt-32 pb-16 md:pt-40 md:pb-24">
      <Container className="grid md:grid-cols-[1fr_auto] gap-12 items-center">
        <div>
          <p className="inline-flex items-center gap-2 text-sm font-medium text-emerald-800 bg-emerald-50 ring-1 ring-emerald-200 px-3 py-1 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Founder of BioBrigade
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900">
            Bharathraj Ayyappan
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-slate-600 max-w-xl leading-relaxed">
            Biotechnology researcher building AI and cloud bioinformatics tools at BioBrigade, with research in genetic
            engineering for plastic biodegradation and carbon capture.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Kaunas, Lithuania
            </span>
            <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 hover:text-emerald-700">
              <Mail className="w-4 h-4" /> {contact.email}
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 bg-emerald-700 text-white px-5 py-3 rounded-lg font-semibold hover:bg-emerald-800 transition-colors"
            >
              View my work <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white text-slate-800 ring-1 ring-slate-300 px-5 py-3 rounded-lg font-semibold hover:bg-slate-50 transition-colors"
            >
              Get in touch
            </Link>
          </div>
        </div>
        <div className="order-first md:order-none justify-self-start md:justify-self-end">
          <div className="relative">
            <div className="absolute -inset-2 md:-inset-3 rounded-[2rem] bg-gradient-to-br from-emerald-100 to-sky-100" aria-hidden />
            <img
              src="/profile.jpg"
              alt="Portrait of Bharathraj Ayyappan"
              className="relative w-36 h-44 md:w-64 md:h-72 object-cover object-top rounded-3xl shadow-sm"
            />
          </div>
        </div>
      </Container>
    </section>

    {/* BioBrigade */}
    <section className="py-16 bg-white border-y border-slate-200">
      <Container>
        <SectionTitle
          title="BioBrigade"
          description={bioBrigade.summary}
          action={
            <a
              href={bioBrigade.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
            >
              biobrigade.in <ArrowUpRight className="w-4 h-4" />
            </a>
          }
        />
        <div className="grid md:grid-cols-3 gap-4">
          {ventures.map((venture) => {
            const inner = (
              <>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-slate-900">{venture.name}</h3>
                  {venture.url && <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 flex-shrink-0" />}
                </div>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">{venture.tagline}</p>
                <div className="mt-4">
                  <StatusBadge live={venture.live}>{venture.live ? 'Live' : 'In development'}</StatusBadge>
                </div>
              </>
            );
            const cls = 'group block p-5 rounded-xl border border-slate-200 bg-slate-50/60 transition-colors';
            return venture.url ? (
              <a key={venture.name} href={venture.url} target="_blank" rel="noopener noreferrer" className={`${cls} hover:border-emerald-300 hover:bg-white`}>
                {inner}
              </a>
            ) : (
              <div key={venture.name} className={cls}>
                {inner}
              </div>
            );
          })}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-600">{bioBrigade.pilot}.</p>
          <Link to="/projects" className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-emerald-700">
            All projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Container>
    </section>

    {/* Highlights */}
    <section className="py-16">
      <Container>
        <SectionTitle
          title="Recent highlights"
          action={
            <Link to="/achievements" className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-emerald-700">
              All achievements <ArrowRight className="w-4 h-4" />
            </Link>
          }
        />
        <div className="grid md:grid-cols-3 gap-4">
          {highlights.map((item) => (
            <Card key={item.title} className="p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">{item.date}</p>
              <h3 className="mt-2 font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.text}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>

    {/* CTA */}
    <section>
      <Container>
        <div className="rounded-2xl bg-slate-900 px-6 py-12 sm:px-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Let's work together</h2>
            <p className="mt-2 text-slate-300 max-w-xl">
              Research collaborations, BioBrigade pilot partnerships, or a conversation about biotechnology.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 px-5 py-3 rounded-lg font-semibold hover:bg-slate-100 transition-colors"
          >
            Contact me <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Container>
    </section>
  </>
);

export default Home;
