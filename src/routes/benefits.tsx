import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/fiberon';
import { PageIntro, BenefitsSection, ComparisonSection, CorrosionSection, ContactSection } from '@/components/fiberon/sections';
export const Route=createFileRoute('/benefits')({head:()=>pageHead('Benefits','Explore the strength, durability and handling benefits of corrosion-free GFRP reinforcement.'),component:Page});
function Page(){return <><PageIntro eyebrow={'Benefits'} title={'A better material. A lasting advantage.'} text={'Explore the strength, durability and handling benefits of corrosion-free GFRP reinforcement.'}/><BenefitsSection/><ComparisonSection/><CorrosionSection/><ContactSection/></>}
