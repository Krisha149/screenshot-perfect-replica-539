import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/fiberon';
import { PageIntro, TechnicalSection, QualitySection, SafetySection } from '@/components/fiberon/sections';
export const Route=createFileRoute('/technical-specifications')({head:()=>pageHead('Technical Specifications','Exact diameter-specific technical properties from the Fiberon GFRP Rebars brochure.'),component:Page});
function Page(){return <><PageIntro eyebrow={'Technical Specifications'} title={'The engineering behind every bar.'} text={'Exact diameter-specific technical properties from the Fiberon GFRP Rebars brochure.'}/><TechnicalSection/><QualitySection/><SafetySection/></>}
