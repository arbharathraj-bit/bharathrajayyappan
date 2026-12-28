import { ArrowUpRight, Calendar } from 'lucide-react';
import { Container, Card, PageHeader, SectionTitle, Tag, StatusBadge, BulletList } from '../components/ui';
import { ventures } from '../data/ventures';
import { bioBrigade } from '../data/profile';

const research = {
  title: 'Biodegradation of Plastic using Genetically Modified Pseudomonas aeruginosa',
  period: 'July 2024 – June 2025',
  description:
    'Creation of a genetically modified Pseudomonas aeruginosa that produces higher amounts of lipase and serine hydrolase, enzymes able to degrade LDPE.',
  details: [
    'Genetic modification of Pseudomonas aeruginosa bacteria',
    'Enhanced production of lipase and serine hydrolase enzymes',
    'Target: low-density polyethylene (LDPE) degradation',
    'Potential application in plastic waste management',
    'Presented at GENESIS 24 and BIOCIENCIA 2024',
  ],
  tags: ['Genetic engineering', 'Enzyme technology', 'Microbiology', 'Environmental biotechnology'],
  impact: 'A biological approach to plastic pollution and plastic waste management.',
};

const Projects = () => (
  <>
    <PageHeader
      eyebrow="Projects"
      title="BioBrigade and research"
      lead="The products and ventures I'm building at BioBrigade, and my research in genetic engineering."
    />

    <Container className="space-y-20">
      {/* BioBrigade */}
      <section>
        <div className="rounded-2xl bg-slate-900 text-white p-8 md:p-10">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-emerald-400">My startup</p>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">BioBrigade</h2>
              <p className="mt-4 text-slate-300 leading-relaxed">
                {bioBrigade.summary} {bioBrigade.plans}
              </p>
              <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                {bioBrigade.pilot}
              </p>
            </div>
            <a
              href={bioBrigade.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-white text-slate-900 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-100 transition-colors"
            >
              Visit biobrigade.in <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-4 grid lg:grid-cols-2 gap-4">
          {ventures.map((venture, index) => (
            <Card key={venture.name} className={`p-6 md:p-8 flex flex-col ${index === 0 ? 'lg:col-span-2' : ''}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-xl font-bold text-slate-900">{venture.name}</h3>
                    <StatusBadge live={venture.live}>{venture.status}</StatusBadge>
                  </div>
                  <p className="mt-1 text-sm font-medium text-emerald-700">{venture.tagline}</p>
                </div>
                {venture.url && (
                  <a
                    href={venture.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-emerald-700"
                  >
                    {venture.url.replace('https://', '')} <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
              <p className="mt-4 text-slate-600 leading-relaxed">{venture.description}</p>
              <div className="mt-5 mb-6">
                <BulletList items={venture.features} columns={index === 0 ? 2 : 1} />
              </div>
              <div className="pt-5 border-t border-slate-100 flex flex-wrap gap-2 mt-auto">
                {venture.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Research */}
      <section>
        <SectionTitle title="Research" />
        <Card className="p-6 md:p-8">
          <div className="grid lg:grid-cols-[1fr_280px] gap-8">
            <div>
              <p className="inline-flex items-center gap-2 text-sm text-slate-500">
                <Calendar className="w-4 h-4" /> {research.period}
              </p>
              <h3 className="mt-2 text-xl font-bold text-slate-900">{research.title}</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">{research.description}</p>
              <div className="mt-5">
                <BulletList items={research.details} />
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {research.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-emerald-50 p-6 self-start">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-emerald-800">Potential impact</h4>
              <p className="mt-2 text-sm text-emerald-950/80 leading-relaxed">{research.impact}</p>
            </div>
          </div>
        </Card>
      </section>
    </Container>
  </>
);

export default Projects;
