import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/fiberon';
import { PageIntro, ResourcesSection, KnowledgeSection, FAQSection } from '@/components/fiberon/sections';
export const Route=createFileRoute('/resources')({head:()=>pageHead('Resources','Download the official Fiberon company brochure and explore product, quality and engineering resources.'),component:Page});
function Page(){return <><PageIntro eyebrow={'Resources'} title={'Build on the right information.'} text={'Download the official Fiberon company brochure and explore product, quality and engineering resources.'}/><ResourcesSection full/><KnowledgeSection/><FAQSection/></>}
