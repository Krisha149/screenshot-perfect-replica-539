import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/fiberon';
import { PageIntro, KnowledgeSection, FAQSection } from '@/components/fiberon/sections';
export const Route=createFileRoute('/knowledge')({head:()=>pageHead('Knowledge Center','Educational guides based on the Fiberon company brochure, for contractors, builders and engineers.'),component:Page});
function Page(){return <><PageIntro eyebrow={'Knowledge Center'} title={'Insights for stronger decisions.'} text={'Educational guides based on the Fiberon company brochure, for contractors, builders and engineers.'}/><KnowledgeSection full/><FAQSection/></>}
