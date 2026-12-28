export interface Venture {
  name: string;
  url?: string;
  live: boolean;
  status: string;
  tagline: string;
  description: string;
  features: string[];
  tags: string[];
}

export const ventures: Venture[] = [
  {
    name: 'BioPipeline',
    url: 'https://biopipeline.online',
    live: true,
    status: 'Live',
    tagline: 'Flagship product · plant molecular docking',
    description:
      "Enter a plant's scientific name, such as Curcuma longa, and BioPipeline identifies its key bioactive compounds, maps them to human protein targets and ranks them by predicted binding affinity, with AI-generated efficacy and safety notes and downloadable reports.",
    features: [
      'Bioactive compound discovery from any plant species',
      'Human protein target mapping ranked by predicted binding affinity',
      'AI-generated efficacy and safety notes, downloadable reports',
      'Batch runs, comparisons and reverse search',
      'Sequence and genome tools, phylogenetic trees',
      'Built-in lab calculators',
    ],
    tags: ['Molecular docking', 'Drug discovery', 'Phytochemistry', 'AI'],
  },
  {
    name: 'RGNav',
    url: 'https://rgnav.online',
    live: true,
    status: 'Live',
    tagline: 'R-Gene Navigator · plant resistance genes',
    description:
      "Finds plant resistance (R) genes for any species and shows each gene's AlphaFold 3D structure, for plant breeders and researchers.",
    features: [
      'Benchmarked on RefPlantNLR: 99.8% sensitivity (414/415 validated NLRs), 100% class accuracy',
      'Compare two plant species side by side, or batch-detect across many',
      'Annotate your own proteome from a protein FASTA',
      'R-gene stacking advisor for breeding resistance',
    ],
    tags: ['Bioinformatics', 'AlphaFold', 'Plant immunity'],
  },
  {
    name: 'Bio Carbon Capturing',
    live: false,
    status: 'In development · since May 2024',
    tagline: 'Engineered cyanobacteria that turn CO₂ into biofuel',
    description:
      'A genetically modified Synechococcus that captures carbon dioxide and converts it into biofuel that can be sold as an alternative to diesel.',
    features: [
      'Genetic modification of Synechococcus cyanobacteria',
      'Enhanced CO₂ capture and conversion',
      'Biofuel production as a diesel alternative',
      'Focus on commercial viability and scale',
    ],
    tags: ['Synthetic biology', 'Carbon capture', 'Biofuels'],
  },
];
