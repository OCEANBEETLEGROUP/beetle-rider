// 町の地図の細かい線（src/components/chopper/townGeo.ts）。組み立てのときに /assets/map/town-pc.svg・town-m.svg を書き出す
import type { APIRoute } from 'astro';
import pc from '../../../components/chopper/town-geo-pc.svg?raw';
import m from '../../../components/chopper/town-geo-m.svg?raw';
import { splitGeo } from '../../../components/chopper/townGeo';
const files: Record<string, string> = { 'town-pc': splitGeo(pc, 'town-pc').file, 'town-m': splitGeo(m, 'town-m').file };
export const getStaticPaths = () => Object.keys(files).map((name) => ({ params: { name } }));
export const GET: APIRoute = ({ params }) => new Response(files[params.name!], { headers: { 'Content-Type': 'image/svg+xml' } });
