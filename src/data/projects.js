import bwCestaBasica from '../assets/projects/bw-cesta-basica.webp'
import capricho from '../assets/projects/capricho.webp'
import financeBase from '../assets/projects/finance-base.webp'
import healthData from '../assets/projects/health-data.webp'
import lavanderia from '../assets/projects/lavanderia-5-estrelas.webp'
import pythonStudies from '../assets/projects/python-studies.webp'
import speedCube from '../assets/projects/speed-cube.webp'
import studioVieira from '../assets/projects/studio-vieira.webp'

export const PROJECTS = [
  {
    id: 'capricho',
    name: 'Capricho da Moda',
    description: 'E-commerce real, com vitrine de produtos e painel administrativo em PHP.',
    image: capricho,
    imagePosition: 'left top',
    tags: ['PHP', 'MySQL', 'Bootstrap', 'Hostinger'],
    url: 'https://caprichodamoda.store/public/index.php',
  },
  {
    id: 'bw-cesta-basica',
    name: 'BW Cesta Básica',
    description:
      'Backoffice de uma empresa real: clientes, vendas, cobranças, caixa e estoque em um só lugar.',
    image: bwCestaBasica,
    imagePosition: 'left top',
    tags: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    url: 'https://github.com/allissonsousa/bw-staple-foods',
  },
  {
    id: 'studio-vieira',
    name: 'Studio Vieira Papelaria',
    description:
      'Site de uma cliente real, com serviços, catálogo de trabalhos e pedido de orçamento.',
    image: studioVieira,
    imagePosition: 'left top',
    tags: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://papelaria-studio-react.vercel.app/',
  },
  {
    id: 'lavanderia-5-estrelas',
    name: 'Lavanderia 5 Estrelas',
    description:
      'Site de uma lavanderia de Areado/MG, com serviços, planos e cálculo de preço.',
    image: lavanderia,
    imagePosition: 'left top',
    tags: ['Next.js', 'React', 'TypeScript'],
    url: 'https://lavanderia-5-estrelas.vercel.app/',
  },
  {
    id: 'health-data',
    name: 'Saúde Quest',
    description: 'Análise de dados públicos de saúde com Python.',
    image: healthData,
    tags: ['Python', 'API', 'AI', 'SQL', 'Excel'],
    url: 'https://github.com/allissonsousa/Health-Data-Py',
  },
  {
    id: 'finance-base',
    name: 'Finance View',
    description: 'Acompanhamento de valores da bolsa, com CRUD em Java.',
    image: financeBase,
    tags: ['Java', 'Spring', 'SQL', 'Docker'],
    url: 'https://github.com/allissonsousa/Finance-Base-Java',
  },
  {
    id: 'speed-cube',
    name: 'Speed Timer',
    description: 'Cronômetro para cubo mágico com métricas.',
    image: speedCube,
    tags: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://allissonsousa.github.io/SpeedCubee-Timer/pages/home.html',
  },
  {
    id: 'python-study',
    name: 'Python Study',
    description: 'Estudos e testes realizados com Python.',
    image: pythonStudies,
    tags: ['Python', 'Excel', 'SQL', 'Pandas'],
    url: 'https://github.com/allissonsousa/Python-Study',
  },
]
