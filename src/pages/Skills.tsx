import { Camera, FlaskConical, Trophy, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Container, Card, PageHeader, SectionTitle, Tag } from '../components/ui';

interface SkillGroup {
  title: string;
  icon: LucideIcon;
  skills: { name: string; description: string }[];
}

const groups: SkillGroup[] = [
  {
    title: 'Technical',
    icon: FlaskConical,
    skills: [
      { name: 'Genetic engineering', description: 'Genetic modification techniques and synthetic biology' },
      { name: 'Biotechnology research', description: 'Research methodology and experimental design' },
      { name: 'Microbiology', description: 'Bacterial culture, modification and analysis' },
      { name: 'Environmental science', description: 'Environmental impact assessment and sustainability' },
      { name: 'MATLAB', description: 'Bioengineering applications and data analysis' },
    ],
  },
  {
    title: 'Interpersonal',
    icon: Users,
    skills: [
      { name: 'Scientific presentation', description: 'Conference presentations and academic communication' },
      { name: 'Research leadership', description: 'Leading research projects and team coordination' },
      { name: 'Team collaboration', description: 'Teamwork in research environments' },
      { name: 'Project management', description: 'Managing research timelines and deliverables' },
    ],
  },
  {
    title: 'Creative',
    icon: Camera,
    skills: [
      { name: 'Photography', description: 'Photography and visual documentation' },
      { name: 'Video editing', description: 'Content creation and multimedia production' },
      { name: 'Digital marketing', description: 'Online marketing strategies and brand development' },
      { name: 'Social media management', description: 'Social media strategy and content management' },
    ],
  },
];

const sports = [
  { name: 'Football', description: 'Competitive player with semi-professional experience' },
  { name: 'Cricket', description: 'Active cricket player' },
  { name: 'Table tennis', description: 'Recreational player' },
];

const Skills = () => (
  <>
    <PageHeader
      eyebrow="Skills"
      title="What I work with"
      lead="Lab and research skills, the way I work with people, and the creative side I bring to both."
    />

    <Container className="space-y-16">
      <div className="grid lg:grid-cols-3 gap-4">
        {groups.map(({ title, icon: Icon, skills }) => (
          <Card key={title} className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 grid place-items-center">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">{title}</h2>
            </div>
            <ul className="space-y-4">
              {skills.map((skill) => (
                <li key={skill.name}>
                  <p className="font-medium text-slate-900">{skill.name}</p>
                  <p className="text-sm text-slate-600">{skill.description}</p>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <section>
        <SectionTitle title="Beyond the lab" />
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 grid place-items-center">
              <Trophy className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Sports</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {sports.map((sport) => (
              <div key={sport.name}>
                <p className="font-medium text-slate-900">{sport.name}</p>
                <p className="text-sm text-slate-600">{sport.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-2">
            <span className="text-sm text-slate-500 mr-1">Also:</span>
            {['Photography', 'Video editing', 'Digital marketing', 'Social media'].map((hobby) => (
              <Tag key={hobby}>{hobby}</Tag>
            ))}
          </div>
        </Card>
      </section>
    </Container>
  </>
);

export default Skills;
