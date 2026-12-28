import { useMemo, useState } from 'react';
import { MapPin } from 'lucide-react';
import { Container, Card, PageHeader, BulletList } from '../components/ui';

type Category = 'conference' | 'internship' | 'workshop' | 'honor';

interface Achievement {
  category: Category;
  title: string;
  organization: string;
  location: string;
  date: string; // dd/mm/yyyy or "dd/mm/yyyy – dd/mm/yyyy"
  description: string[];
}

const achievements: Achievement[] = [
  // Conferences & competitions
  {
    category: 'conference',
    title: 'FUTUREPRENEUR 2024',
    organization: 'TN Chamber Madurai',
    location: 'Madurai, India',
    date: '30/11/2024',
    description: ['Presented the pitch deck for Bio Carbon Capturing, a BioBrigade venture', 'Event conducted by Startup TN'],
  },
  {
    category: 'conference',
    title: 'BIOCIENCIA 2024',
    organization: 'SIMATS Engineering',
    location: 'Chennai, India',
    date: '17/10/2024 – 18/10/2024',
    description: [
      'Presented paper on "Biodegradation of plastic using genetically modified Pseudomonas aeruginosa"',
      'Participated in international biotechnology conference',
    ],
  },
  {
    category: 'conference',
    title: 'GENESIS 24',
    organization: 'SRM VDP',
    location: 'Chennai, India',
    date: '04/10/2024',
    description: ['Presented paper on "Biodegradation of plastic using genetically modified Pseudomonas aeruginosa"'],
  },
  {
    category: 'conference',
    title: 'Carbon Zero Challenge 3.0',
    organization: 'Indian Institute of Technology Madras',
    location: 'Chennai, India',
    date: '26/07/2023 – 28/07/2023',
    description: ['Presented idea at "Pitch for the Planet"', 'Competed in environmental innovation challenge'],
  },
  {
    category: 'conference',
    title: 'Unleashing the Wings of STEM 2023',
    organization: 'Vels Institute of Science Technology and Advanced Studies',
    location: 'Chennai, India',
    date: '21/07/2023',
    description: ['National level STEM competition'],
  },
  {
    category: 'conference',
    title: 'Recent Trends in Biotechnology and Its Applications',
    organization: 'Vels Institute of Science Technology and Advanced Studies',
    location: 'Chennai, India',
    date: '20/03/2023 – 21/03/2023',
    description: ['Presented paper on "Salt tolerant genetically modified Oryza sativa"'],
  },

  // Internships
  {
    category: 'internship',
    title: 'Bionyme Laboratories',
    organization: 'Laboratory',
    location: 'Chennai, India',
    date: '11/12/2023 – 30/12/2023',
    description: ['Plant tissue culture', 'Worked in the plant tissue culturing domain'],
  },
  {
    category: 'internship',
    title: 'Haritha Institute & Research Foundation',
    organization: 'Research institute',
    location: 'Chennai, India',
    date: '29/05/2023 – 21/06/2023',
    description: ['Enzyme & microbial technology', 'Worked in the field of microbiology and enzyme production'],
  },
  {
    category: 'internship',
    title: 'Rapture Biotechnology',
    organization: 'Biotechnology company',
    location: 'Chennai, India',
    date: '27/05/2023 – 17/06/2023',
    description: [
      'Genomic and recombinant DNA technology',
      'Bioprocess engineering and technology',
      'Bioinformatics and computational biology',
    ],
  },
  {
    category: 'internship',
    title: 'Geomarine Biotechnologies',
    organization: 'Biotechnology company',
    location: 'Chennai, India',
    date: '27/01/2023 – 28/04/2023',
    description: ['Completed skill development course on "Probiotics Technology"'],
  },
  {
    category: 'internship',
    title: 'Chennai Mettax Lab',
    organization: 'Testing laboratory',
    location: 'Chennai, India',
    date: '07/12/2022 – 14/12/2022',
    description: ['Proximate analysis', 'Worked in the field of quantification of food analysis'],
  },
  {
    category: 'internship',
    title: 'Mass Diagnostic Centre',
    organization: 'Diagnostic centre',
    location: 'Chennai, India',
    date: '11/03/2022 – 28/05/2022',
    description: ['Completed skill development course on "Clinical Pathology"'],
  },

  // Workshops
  {
    category: 'workshop',
    title: 'MATLAB for Lifescience: Unlocking Bioengineering Potential',
    organization: 'ARK Infosolutions Private Limited',
    location: 'Chennai, India',
    date: '30/01/2025 – 31/01/2025',
    description: ['MATLAB programming for life sciences', 'Bioengineering applications and data analysis'],
  },
  {
    category: 'workshop',
    title: 'Vaccine Technology',
    organization: 'Haritha Institute & Research Foundation',
    location: 'Chennai, India',
    date: '03/06/2023',
    description: ['One-day workshop on vaccine technology'],
  },
  {
    category: 'workshop',
    title: 'Financial Literacy & Empowerment Workshop',
    organization: 'Vels Institute of Science Technology and Advanced Studies',
    location: 'Chennai, India',
    date: '11/03/2023',
    description: ['Personal finance management'],
  },

  // Honors & awards
  {
    category: 'honor',
    title: 'Fourth Place, Quiz Competition',
    organization: 'VISTAS',
    location: 'Chennai, India',
    date: '02/08/2024',
    description: ['Certificate of Merit for fourth place', 'Quiz conducted by Bureau of Indian Standards'],
  },
  {
    category: 'honor',
    title: 'Second Prize, Pixel Pulse',
    organization: 'Anna University',
    location: 'Chennai, India',
    date: '03/04/2024',
    description: ['Certificate of Achievement at BIOTECHCELLENCE 24'],
  },
  {
    category: 'honor',
    title: 'Certificate of Appreciation, Registration Team',
    organization: 'VISTAS',
    location: 'Chennai, India',
    date: '20/03/2024',
    description: ['Part of the registration team for VELS NAKSHATRA 2024'],
  },
  {
    category: 'honor',
    title: 'Consolation Prize, AD MAD',
    organization: 'Bureau of Indian Standards',
    location: 'Chennai, India',
    date: '06/10/2023',
    description: ['Won consolation prize in the AD MAD event conducted by Bureau of Indian Standards'],
  },
  {
    category: 'honor',
    title: 'Certificate of Participation, Vels Stars 2023',
    organization: 'Vels Institute of Science Technology and Advanced Studies',
    location: 'Chennai, India',
    date: '22/09/2023',
    description: ['Participated in the variety event at Vels Stars 2023'],
  },
  {
    category: 'honor',
    title: 'Participation Prize, Essay Competition',
    organization: 'VISTAS',
    location: 'Chennai, India',
    date: '13/09/2023',
    description: ['Essay competition for SWACHHATA PAKHWADA-2023'],
  },
  {
    category: 'honor',
    title: 'First Prize, Poster Making',
    organization: 'VISTAS',
    location: 'Chennai, India',
    date: '30/08/2023',
    description: ['Poster making competition on World Entrepreneurship Day'],
  },
];

const categories: { key: Category | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'conference', label: 'Conferences & competitions' },
  { key: 'internship', label: 'Internships' },
  { key: 'workshop', label: 'Workshops' },
  { key: 'honor', label: 'Awards' },
];

const categoryLabel: Record<Category, string> = {
  conference: 'Conference',
  internship: 'Internship',
  workshop: 'Workshop',
  honor: 'Award',
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const parseDate = (d: string) => {
  const [day, month, year] = d.trim().split('/').map(Number);
  return new Date(year, month - 1, day);
};

const formatRange = (range: string) => {
  const [start, end] = range.split('–').map((part) => parseDate(part));
  const fmt = (date: Date) => `${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
  if (!end || (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear())) return fmt(start);
  if (start.getFullYear() === end.getFullYear()) return `${MONTHS[start.getMonth()]} – ${fmt(end)}`;
  return `${fmt(start)} – ${fmt(end)}`;
};

const Achievements = () => {
  const [active, setActive] = useState<Category | 'all'>('all');

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: achievements.length };
    achievements.forEach((a) => (result[a.category] = (result[a.category] ?? 0) + 1));
    return result;
  }, []);

  const visible = useMemo(
    () =>
      achievements
        .filter((a) => active === 'all' || a.category === active)
        .sort((a, b) => parseDate(b.date.split('–')[0]).getTime() - parseDate(a.date.split('–')[0]).getTime()),
    [active]
  );

  return (
    <>
      <PageHeader
        eyebrow="Achievements"
        title="Conferences, internships and awards"
        lead="Paper presentations, startup pitches, hands-on lab internships, workshops and recognition."
      />

      <Container>
        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Filter achievements">
          {categories.map((c) => (
            <button
              key={c.key}
              role="tab"
              aria-selected={active === c.key}
              onClick={() => setActive(c.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                active === c.key
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-slate-900 hover:ring-slate-300'
              }`}
            >
              {c.label} <span className={active === c.key ? 'text-slate-300' : 'text-slate-400'}>{counts[c.key]}</span>
            </button>
          ))}
        </div>

        {/* List */}
        <Card className="divide-y divide-slate-100">
          {visible.map((item) => (
            <article key={`${item.title}-${item.date}`} className="p-6 grid sm:grid-cols-[140px_1fr] gap-2 sm:gap-6">
              <div className="text-sm">
                <p className="font-medium text-slate-900">{formatRange(item.date)}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">{categoryLabel[item.category]}</p>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-0.5 text-sm text-slate-500 flex flex-wrap items-center gap-x-2">
                  <span>{item.organization}</span>
                  <span aria-hidden>·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {item.location}
                  </span>
                </p>
                <div className="mt-3">
                  <BulletList items={item.description} />
                </div>
              </div>
            </article>
          ))}
        </Card>
      </Container>
    </>
  );
};

export default Achievements;
