import React from 'react';
import { Microscope, Leaf, Calendar, ExternalLink, Beaker, Zap, Dna } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Biodegradation of Plastic using Genetically Modified Pseudomonas Aeruginosa",
      period: "07/07/2024 – 01/06/2025",
      status: "Research Phase",
      description: "Creation of a genetically modified pseudomonas aeruginosa to extract higher amount of lipase and serine hydrolase enzyme which has the ability to degrade LDPE",
      icon: <Microscope className="w-8 h-8" />,
      color: "green",
      details: [
        "Genetic modification of Pseudomonas aeruginosa bacteria",
        "Enhanced production of lipase and serine hydrolase enzymes",
        "Target: Low-density polyethylene (LDPE) degradation",
        "Potential application in plastic waste management",
        "Research presented at multiple conferences"
      ],
      technologies: ["Genetic Engineering", "Enzyme Technology", "Microbiology", "Environmental Biotechnology"],
      impact: "Could revolutionize plastic waste management by providing a biological solution to plastic pollution"
    }
  ];

  const ventures = [
    {
      name: "BioPipeline",
      url: "https://biopipeline.online",
      status: "Live",
      tagline: "Flagship product: plant molecular docking",
      description: "Enter a plant's scientific name, such as Curcuma longa, and BioPipeline identifies its key bioactive compounds, maps them to human protein targets and ranks them by predicted binding affinity, with AI-generated efficacy and safety notes and downloadable reports.",
      icon: <Dna className="w-6 h-6" />,
      features: [
        "Bioactive compound discovery from any plant species",
        "Human protein target mapping ranked by predicted binding affinity",
        "AI-generated efficacy and safety notes, downloadable reports",
        "Batch runs, comparisons and reverse search",
        "Sequence and genome tools, phylogenetic trees",
        "Built-in lab calculators"
      ],
      tags: ["Molecular Docking", "Drug Discovery", "Phytochemistry", "AI"]
    },
    {
      name: "RGNav — R-Gene Navigator",
      url: "https://rgnav.online",
      status: "Live",
      tagline: "Detect resistance genes in any plant",
      description: "Finds plant resistance (R) genes for any species and shows each gene's AlphaFold 3D structure, for plant breeders and researchers.",
      icon: <Dna className="w-6 h-6" />,
      features: [
        "Benchmarked on RefPlantNLR: 99.8% sensitivity (414/415 validated NLRs), 100% class accuracy",
        "Compare two plant species side by side, or batch-detect across many",
        "Annotate your own proteome from a protein FASTA",
        "R-gene stacking advisor for breeding resistance"
      ],
      tags: ["Bioinformatics", "AlphaFold", "Plant Immunity"]
    },
    {
      name: "Bio Carbon Capturing",
      url: "",
      status: "In development · since May 2024",
      tagline: "Engineered cyanobacteria that turn CO₂ into biofuel",
      description: "A genetically modified Synechococcus that captures carbon dioxide and converts it into biofuel that can be sold as an alternative to diesel.",
      icon: <Leaf className="w-6 h-6" />,
      features: [
        "Genetic modification of Synechococcus cyanobacteria",
        "Enhanced CO₂ capture and conversion",
        "Biofuel production as a diesel alternative",
        "Focus on commercial viability and scale"
      ],
      tags: ["Synthetic Biology", "Carbon Capture", "Biofuels"]
    }
  ];

  const monthsBetween = (period: string) => {
    const [start, end] = period.split('–').map((p) => p.trim());
    const parse = (d: string) => {
      const [day, month, year] = d.split('/').map(Number);
      return new Date(year, month - 1, day);
    };
    const from = parse(start);
    const to = end === 'Current' ? new Date() : parse(end);
    const months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
    if (months >= 12) {
      const years = Math.floor(months / 12);
      const rest = months % 12;
      return `${years} yr${years > 1 ? 's' : ''}${rest ? ` ${rest} mo` : ''}`;
    }
    return `${months} months`;
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'green':
        return {
          bg: 'from-green-50 to-green-100',
          border: 'border-green-200',
          icon: 'bg-green-600',
          badge: 'bg-green-100 text-green-800',
          button: 'text-green-600 hover:text-green-700'
        };
      case 'blue':
        return {
          bg: 'from-blue-50 to-blue-100',
          border: 'border-blue-200',
          icon: 'bg-blue-600',
          badge: 'bg-blue-100 text-blue-800',
          button: 'text-blue-600 hover:text-blue-700'
        };
      default:
        return {
          bg: 'from-gray-50 to-gray-100',
          border: 'border-gray-200',
          icon: 'bg-gray-600',
          badge: 'bg-gray-100 text-gray-800',
          button: 'text-gray-600 hover:text-gray-700'
        };
    }
  };

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-6">
            Projects
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            BioBrigade, my AI and bioinformatics startup, and my biotechnology research.
          </p>
        </div>

        {/* BioBrigade */}
        <div className="mb-16">
          <div className="bg-gradient-to-br from-green-600 to-blue-600 text-white p-8 rounded-2xl shadow-xl mb-6">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <p className="uppercase tracking-wider text-sm text-green-100 font-semibold mb-1">My startup</p>
                <h2 className="text-4xl font-bold">BioBrigade</h2>
                <p className="text-green-50 font-medium mt-1">AI and cloud bioinformatics startup</p>
              </div>
              <a
                href="https://biobrigade.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-green-700 font-semibold px-5 py-2 rounded-full hover:shadow-lg transition-all duration-200"
              >
                biobrigade.in <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            <p className="text-lg text-white/90 leading-relaxed max-w-4xl">
              One browser-based computational biology platform for research labs, hospitals, and biotech, pharma and
              agricultural teams. 11 specialised products are planned across drug discovery, antimicrobial resistance,
              rare disease diagnostics and crop science. BioPipeline and RGNav are live, and Bio Carbon Capturing is in
              development.
            </p>
            <p className="mt-4 inline-block bg-white/15 px-4 py-2 rounded-full text-sm font-medium">
              Now inviting pilot partners in India and Europe
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {ventures.map((venture, index) => {
              const live = venture.status === 'Live';
              const cardClass = `group bg-white p-6 rounded-2xl border border-gray-100 shadow-lg flex flex-col transition-all duration-300 ${venture.url ? 'hover:shadow-xl hover:-translate-y-1' : ''} ${index === 0 ? 'lg:col-span-2' : ''}`;
              const body = (
                <>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-gradient-to-br from-green-600 to-blue-600 rounded-xl text-white">
                        {venture.icon}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-xl font-bold text-gray-800">{venture.name}</h3>
                          <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${live ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                            {venture.status}
                          </span>
                        </div>
                        <p className="text-green-600 text-sm font-medium">{venture.tagline}</p>
                      </div>
                    </div>
                    {venture.url && <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-green-600 flex-shrink-0" />}
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-4">{venture.description}</p>
                  <ul className="grid md:grid-cols-2 gap-2 mb-4">
                    {venture.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-gray-600 text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-1.5 flex-shrink-0"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {venture.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-gray-50 text-gray-700 text-xs rounded-full border border-gray-200">
                        {tag}
                      </span>
                    ))}
                    {venture.url && (
                      <span className="px-3 py-1 text-xs text-blue-600 font-medium">{venture.url.replace('https://', '')}</span>
                    )}
                  </div>
                </>
              );
              return venture.url ? (
                <a key={venture.name} href={venture.url} target="_blank" rel="noopener noreferrer" className={cardClass}>
                  {body}
                </a>
              ) : (
                <div key={venture.name} className={cardClass}>
                  {body}
                </div>
              );
            })}
          </div>
        </div>

        <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center gap-3">
          <Microscope className="w-8 h-8 text-blue-600" />
          Research
        </h2>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => {
            const colors = getColorClasses(project.color);
            
            return (
              <div key={index} className={`bg-gradient-to-br ${colors.bg} p-8 rounded-2xl ${colors.border} border hover:shadow-xl transition-all duration-300`}>
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Project Header */}
                  <div className="lg:col-span-2">
                    <div className="flex items-start gap-4 mb-6">
                      <div className={`p-3 ${colors.icon} rounded-xl text-white flex-shrink-0`}>
                        {project.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                          <span className={`inline-block px-3 py-1 ${colors.badge} text-sm font-medium rounded-full`}>
                            {project.status}
                          </span>
                          <div className="flex items-center gap-2 text-gray-500 text-sm">
                            <Calendar className="w-4 h-4" />
                            <span>{project.period}</span>
                          </div>
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">{project.title}</h2>
                        <p className="text-gray-600 leading-relaxed">{project.description}</p>
                      </div>
                    </div>

                    {/* Project Details */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <Beaker className="w-5 h-5" />
                        Key Research Areas
                      </h3>
                      <ul className="space-y-2">
                        {project.details.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-600">
                            <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <Zap className="w-5 h-5" />
                        Technologies & Methods
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <span key={idx} className="px-3 py-1 bg-white text-gray-700 text-sm rounded-full border border-gray-200">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Project Impact */}
                  <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-xl border border-gray-200 h-full">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <ExternalLink className="w-5 h-5" />
                        Potential Impact
                      </h3>
                      <p className="text-gray-600 leading-relaxed mb-6">
                        {project.impact}
                      </p>
                      
                      {/* Project Stats */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-500 text-sm">Duration</span>
                          <span className="font-medium text-gray-800">
                            {monthsBetween(project.period)}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-500 text-sm">Status</span>
                          <span className="font-medium text-gray-800">{project.status}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-500 text-sm">Field</span>
                          <span className="font-medium text-gray-800">Biotechnology</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Future Projects Section */}
        <div className="mt-16 bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Future Research Directions</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Microscope className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Advanced Genetic Circuits</h3>
              <p className="text-gray-600 text-sm">
                Developing more sophisticated genetic control systems for enhanced efficiency
              </p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200">
              <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Scalable Solutions</h3>
              <p className="text-gray-600 text-sm">
                Focusing on industrial-scale implementation of biotechnology solutions
              </p>
            </div>
            <div className="text-center p-6 bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl border border-teal-200">
              <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Multi-target Approaches</h3>
              <p className="text-gray-600 text-sm">
                Combining multiple environmental challenges into integrated solutions
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Projects;