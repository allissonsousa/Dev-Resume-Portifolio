import bwCestaBasica from '../assets/projects/bw-cesta-basica.webp'
import capricho from '../assets/projects/capricho.webp'
import lavanderia from '../assets/projects/lavanderia-5-estrelas.webp'
import qaStudies from '../assets/projects/qa-studies.webp'
import speedCube from '../assets/projects/speed-cube.webp'
import studioVieira from '../assets/projects/studio-vieira.webp'

/** Projeto sem `url` aparece com o aviso "Código privado" no lugar do link. */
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
      'Site de uma lavanderia de Areado/MG, com preços, planos e montagem de pedido.',
    image: lavanderia,
    imagePosition: 'left top',
    tags: ['Next.js', 'React', 'TypeScript'],
    url: 'https://lavanderia-5-estrelas.vercel.app/',
  },
  {
    id: 'qa-studies',
    name: 'QA Studies',
    description:
      'Automação de testes e2e e de API com Cypress, Page Objects e execução no GitHub Actions.',
    image: qaStudies,
    imagePosition: 'left top',
    tags: ['Cypress', 'JavaScript', 'API', 'CI'],
    url: 'https://github.com/allissonsousa/QA-studies',
  },
  {
    id: 'speed-cube',
    name: 'SpeedCubee',
    description: 'Cronômetro para cubo mágico com métricas.',
    image: speedCube,
    tags: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://allissonsousa.github.io/SpeedCubee-Timer/pages/home.html',
  },
]
