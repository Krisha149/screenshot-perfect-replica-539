import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/fiberon';
import { PageIntro, ApplicationSection, FieldGallery, ContactSection } from '@/components/fiberon/sections';
export const Route=createFileRoute('/applications')({head:()=>pageHead('Applications','Explore the infrastructure, industrial and water applications listed in our company brochure.'),component:Page});
function Page(){return <><PageIntro eyebrow={'Applications'} title={'Stronger foundations. Everywhere.'} text={'Explore the infrastructure, industrial and water applications listed in our company brochure.'}/><ApplicationSection full/><FieldGallery/><ContactSection/></>}
