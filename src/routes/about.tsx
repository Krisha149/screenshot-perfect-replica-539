import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/lib/fiberon';
import { PageIntro, AboutSection, QualitySection, SafetySection, ContactSection } from '@/components/fiberon/sections';
export const Route=createFileRoute('/about')({head:()=>pageHead('About Fiberon','Founded in 2026 to bring corrosion-free reinforcement to India’s infrastructure.'),component:Page});
function Page(){return <><PageIntro eyebrow={'About Fiberon'} title={'Engineering a stronger tomorrow.'} text={'Founded in 2026 to bring corrosion-free reinforcement to India’s infrastructure.'}/><AboutSection full/><QualitySection/><SafetySection/><ContactSection/></>}
