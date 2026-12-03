import imgOne from '../assets/img/one.webp';
import imgTwo from '../assets/img/two.webp';
import imgThree from '../assets/img/three.webp';
import imgFour from '../assets/img/four.webp';
import imgFive from '../assets/img/five.png';
import type { News } from '../types/news';

export const newsData: News[] = [
  {
    title: 'The places we build shape the lives we lead',
    url: '/news/the-places-we-build',
    img: imgOne,
    description:
      'A closer look at the city, and the possibilities hiding in plain sight through contemporary architecture and urban planning.',
    date: '2026-11-28',
  },
  {
    title: 'El arte de prestar atención',
    url: '/news/el-arte-de-prestar-atencion',
    img: imgTwo,
    description:
      'Finding meaning in the things we usually pass by: how slow observation transforms visual storytelling and cinema.',
    date: '2026-11-21',
  },
  {
    title: 'Menos es más',
    url: '/news/menos-es-mas',
    img: imgThree,
    description:
      'Objects and spaces that make a quiet case for simplicity, stripping away noise to highlight essential form.',
    date: '2026-11-14',
  },
  {
    title: 'El drama, en la ciudad',
    url: '/news/el-drama-en-la-ciudad',
    img: imgFour,
    description:
      'Why the most interesting ideas live at the edges, exploring independent audiovisual production across Madrid.',
    date: '2026-11-05',
  },
  {
    title: 'Miradas que conectan proyectos',
    url: '/news/miradas-que-conectan-proyectos',
    img: imgFive,
    description:
      'Behind the scenes with APPA creators collaborating on art direction, sound design, and new narrative formats.',
    date: '2026-10-29',
  },
];
