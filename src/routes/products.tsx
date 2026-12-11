import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/fiberon';
import { PageIntro, ProductSection, FeatureSection, ContactSection } from '@/components/fiberon/sections';
export const Route=createFileRoute('/products')({head:()=>pageHead('Our Products','Discover Fiberon GFRP rebars in seven diameters, with custom lengths and a helical wrap for a strong grip in concrete.'),component:Page});
function Page(){return <><PageIntro eyebrow={'Our Products'} title={'Precision engineered for lasting strength.'} text={'Discover Fiberon GFRP rebars in seven diameters, with custom lengths and a helical wrap for a strong grip in concrete.'}/><ProductSection full/><FeatureSection/><ContactSection/></>}
