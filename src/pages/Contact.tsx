import { ArrowUpRight, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Container, Card, PageHeader, SectionTitle } from '../components/ui';
import { contact, bioBrigade } from '../data/profile';

const methods = [
  { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}`, note: 'Best for detailed discussions' },
  { icon: Phone, label: 'Phone', value: contact.phoneDisplay, href: contact.phoneHref, note: 'Calls during business hours' },
  { icon: MessageCircle, label: 'WhatsApp', value: contact.phoneDisplay, href: contact.whatsappHref, note: 'Quick messages' },
  { icon: Linkedin, label: 'LinkedIn', value: contact.linkedinName, href: contact.linkedinHref, note: 'Professional updates' },
];

const reasons = [
  {
    title: 'Research collaboration',
    text: 'Biotechnology research projects, genetic engineering studies and environmental sustainability initiatives.',
    meta: 'Genetic engineering · Environmental biotechnology · Microbiology',
  },
  {
    title: 'BioBrigade pilot partnerships',
    text: `${bioBrigade.pilot}: research labs, hospitals, and biotech, pharma and agricultural teams.`,
    meta: 'BioPipeline · RGNav · Bio Carbon Capturing',
  },
  {
    title: 'Speaking & presentations',
    text: 'Conference presentations, workshops and talks on biotechnology and environmental innovation.',
    meta: 'Presented at GENESIS 24, BIOCIENCIA 2024 and FUTUREPRENEUR 2024',
  },
];

const Contact = () => (
  <>
    <PageHeader
      eyebrow="Contact"
      title="Let's talk"
      lead="Interested in collaborating on biotechnology research, piloting BioBrigade, or discussing an idea? I'd love to hear from you."
    />

    <Container className="space-y-16">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {methods.map(({ icon: Icon, label, value, href, note }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="group bg-white border border-slate-200 rounded-2xl p-6 hover:border-emerald-300 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 grid place-items-center">
                <Icon className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-700 transition-colors" />
            </div>
            <p className="mt-4 text-sm text-slate-500">{label}</p>
            <p className="font-semibold text-slate-900 break-all">{value}</p>
            <p className="mt-1 text-xs text-slate-500">{note}</p>
          </a>
        ))}
      </div>

      <section>
        <SectionTitle title="Ways to work together" />
        <div className="grid md:grid-cols-3 gap-4">
          {reasons.map((reason) => (
            <Card key={reason.title} className="p-6 flex flex-col">
              <h3 className="font-semibold text-slate-900">{reason.title}</h3>
              <p className="mt-2 flex-1 text-sm text-slate-600 leading-relaxed">{reason.text}</p>
              <p className="mt-4 pt-4 min-h-[3rem] border-t border-slate-100 text-xs font-medium text-emerald-800">{reason.meta}</p>
            </Card>
          ))}
        </div>
      </section>

      <Card className="p-6 flex items-start gap-4">
        <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 grid place-items-center flex-shrink-0">
          <MapPin className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-semibold text-slate-900">Address</h3>
          <p className="mt-1 text-sm text-slate-600 leading-relaxed">
            15/18 Ashwin Aditya apt 15/53, Dr Ranga road, Mylapore, Chennai 600004, India
          </p>
        </div>
      </Card>
    </Container>
  </>
);

export default Contact;
