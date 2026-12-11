import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/fiberon';
import { PageIntro, ContactSection } from '@/components/fiberon/sections';
export const Route=createFileRoute('/contact')({head:()=>pageHead('Contact','Talk to Fiberon Industries about your project, bar diameter, quantity and delivery location.'),component:Page});
function Page(){return <><PageIntro eyebrow={'Contact'} title={'Let’s build stronger together.'} text={'Talk to Fiberon Industries about your project, bar diameter, quantity and delivery location.'}/><ContactSection full/></>}
