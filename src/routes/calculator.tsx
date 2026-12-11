import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/fiberon';
import { PageIntro, CalculatorSection, FAQSection } from '@/components/fiberon/sections';
export const Route=createFileRoute('/calculator')({head:()=>pageHead('Quantity Calculator','Estimate preliminary GFRP bar counts, running length and weight using Fiberon product data.'),component:Page});
function Page(){return <><PageIntro eyebrow={'Quantity Calculator'} title={'Your reinforcement. Calculated.'} text={'Estimate preliminary GFRP bar counts, running length and weight using Fiberon product data.'}/><CalculatorSection/><FAQSection/></>}
