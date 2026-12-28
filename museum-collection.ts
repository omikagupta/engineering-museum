import { collection, github } from './projects';
import { evidence } from './evidence';
import { adaptations, source } from './adaptations';

const entries = Object.fromEntries(collection.map(p=>[p.slug,p]));
export const museums = [
 {slug:'entrance',title:'Entrance',short:'Entrance'},
 {slug:'corridor',title:'Corridor',short:'Corridor'},
 {slug:'repobrain',title:'RepoBrain V2',short:'RepoBrain',subtitle:'The Architecture of Code',image:'/graph.webp',source:evidence[0].records[8].source,stamp:'Tomli · 43a86ade · File imports',explanation:'__init__.py imports _parser.py; _parser.py imports _re.py and _types.py; _re.py imports _types.py.',scope:'Commit-pinned browser analysis'},
 {slug:'api-gateway',title:'API Gateway',short:'Gateway',subtitle:'Anatomy of a Request',image:'/workspace-4.webp',source:source(0,adaptations[0].engine),stamp:'Browser simulation · 1c448eac',explanation:'Quota and route checks precede access policy; breaker checks precede eligible cache lookup; requests finish with ordered response traces. Successful user creation queues a simulated event.',scope:'Browser simulation · adapted from Pushpit’s gateway'},
 {slug:'signal-check',title:'Signal Check',short:'Signal',subtitle:'Reading the Warning Signs',image:'/2.webp',source:evidence[1].records[0].source,stamp:'Rules-only screening · 1ce96030',explanation:'Text patterns and lexical URL features produce matched clues and risk evidence. Destination links are not opened. Model inference is not enabled.',scope:'Anonymous rules-only screening · no ML inference'},
 {slug:'razorrecon',title:'RazorRecon AI',short:'RazorRecon',subtitle:'The Art of Reconciliation',image:'/3.webp',source:evidence[2].records[5].source,stamp:'Deterministic matching · 2cf36ddb',explanation:'Validated payment and settlement records are matched; the result distinguishes matched amounts, mismatches and missing settlements. Human review remains separate from calculation.',scope:'Synthetic public demo · private workspace separate'},
 {slug:'distributed-crawler',title:'Distributed Crawler',short:'Crawler',subtitle:'Mapping the Frontier',image:'/workspace-5.webp',source:source(1,adaptations[1].engine),stamp:'Fictional sites · d00d5bb1',explanation:'A seed enters a FIFO frontier. Bounded worker slots resolve fixtures; successful pages are indexed and unseen links enqueue within the depth limit. A seen set suppresses repeated paths.',scope:'Browser simulation · adapted from Pushpit’s Go crawler'},
 {slug:'atlas-os',title:'ATLAS-OS',short:'ATLAS-OS',subtitle:'From Knowledge to Action',image:'/workspace-6.webp',source:source(2,adaptations[2].engine),stamp:'Local fixtures · 725641f8',explanation:'Keyword retrieval ranks four fixed notes. A response template cites the selected note; a separate predefined plan can be reviewed and saved as tasks. No model is called.',scope:'Local-first fixture demo · adapted from Pushpit1’s workspace'},
] as const;
export type MuseumScene = typeof museums[number];
export type Exhibition = Extract<MuseumScene,{image:string}>;
export function isExhibition(scene:MuseumScene):scene is Exhibition{return 'image' in scene;}
export const projectFor=(scene:Exhibition)=>entries[scene.slug];
export const projectLinks=(scene:Exhibition)=>({caseStudy:'/projects/'+scene.slug,demo:projectFor(scene).demo,github:github+'/'+projectFor(scene).repo,source:scene.source});
