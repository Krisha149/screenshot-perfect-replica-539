import p06 from '@/assets/crisp-p06.webp.asset.json';
import p08 from '@/assets/crisp-p08.webp.asset.json';
import p10 from '@/assets/crisp-p10.webp.asset.json';
import p12 from '@/assets/crisp-p12.webp.asset.json';
import p16 from '@/assets/crisp-p16.webp.asset.json';
import p20 from '@/assets/crisp-p20.webp.asset.json';
import p25 from '@/assets/crisp-p25.webp.asset.json';
import logo from '@/assets/fiberon-logo.asset.json';
import brochure from '@/assets/fiberon-brochure.asset.json';
import hero from '@/assets/reinforcement-hero.asset.json';
import product from '@/assets/gfrp-product.asset.json';
import factory from '@/assets/pultrusion-factory.asset.json';
import bridge from '@/assets/crisp-bridge.webp.asset.json';
import warehouse from '@/assets/crisp-warehouse.webp.asset.json';
import barrier from '@/assets/crisp-barrier.webp.asset.json';
import slab from '@/assets/crisp-slab.webp.asset.json';
import roads from '@/assets/crisp-roads.webp.asset.json';
import water from '@/assets/crisp-water.webp.asset.json';
import drains from '@/assets/crisp-drains.webp.asset.json';
import tunnel from '@/assets/crisp-tunnel.webp.asset.json';

const assetUrl = (url: string) => `${import.meta.env.BASE_URL}${url.replace(/^\/+/, '')}`;

export const assets = { logo: assetUrl(logo.url), brochure: assetUrl(brochure.url), hero: assetUrl(hero.url), product: assetUrl(product.url), factory: assetUrl(factory.url) };
export const company = { name: 'Fiberon Industries', email: 'fiberonindustries@gmail.com', phones: ['+91 6359983999', '+91 6354532218'], address: 'FF - 59, Aakar Avenue, Radhanpur Road, Panchot, Mahesana - 384002, Gujarat, India.', whatsapp: 'https://wa.me/916359983999?text='+encodeURIComponent('Hello Fiberon Industries, I am interested in your GFRP rebars. Please share more details.') };
export const products = [{ diameter:6, image:assetUrl(p06.url), weight:0.065 },{ diameter:8, image:assetUrl(p08.url), weight:0.116 },{ diameter:10, image:assetUrl(p10.url), weight:0.175 },{ diameter:12, image:assetUrl(p12.url), weight:0.25 },{ diameter:16, image:assetUrl(p16.url), weight:0.45 },{ diameter:20, image:assetUrl(p20.url), weight:0.685 },{ diameter:25, image:assetUrl(p25.url), weight:1.07 }];
export const specifications = [
 ['Glass content','%','≥ 75','≥ 80'],
 ['Tensile strength','MPa','700 – 850','800 – 1100'],
 ['Transverse shear','MPa','≥ 130','135 – 200'],
 ['Modulus of elasticity','MPa','≥ 45,000','45,000 – 55,000'],
 ['Ultimate tensile strain','%','≥ 1.1','≥ 1.1'],
 ['Glass transition temperature','°C','≥ 100','101 – 115'],
 ['Moisture absorption (short)','%','≤ 0.25','≤ 0.25'],
 ['Moisture absorption (long)','%','≤ 1','≤ 1'],
 ['Alkaline resistance','–','≥ 80% retained','≥ 80% retained'],
 ['Bond strength','MPa','≥ 7.6','8 – 15'],
];
export const largeSpecifications = specifications.map((row,i)=>i===1 ? ['Tensile strength','MPa','550 – 650','≥ 650 – 700'] : row);
export const features = ['Lightweight','Corrosion-resistant','Strong','Cost-effective','Low maintenance','Longer service life','Easy handling','Strong bond strength','Customised lengths','Non-conductive','Non-magnetic','Non-electromagnetic'];
export const applications = [
 { name:'Roads & Highways', image:assetUrl(roads.url), description:'Reinforcement for the roads that connect us.', uses:['Approach slabs','Slab culverts','Box culverts','Concrete pavements & CRCP','Retaining walls','Noise barriers','Crash barriers & parapets','Bulkheads & copings','Drains','Foot-over-bridge walkways'] },
 { name:'Industrial / Commercial', image:assetUrl(warehouse.url), description:'Durability for demanding working environments.', uses:['Deck slabs','Underground water tanks','Sewage treatment plants','Flooring','Septic tanks','Chemical & wastewater plants','Boundary walls'] },
 { name:'Real Estate', image:assetUrl(slab.url), description:'Lasting strength, from the ground up.', uses:['Parking garages','Drainage','Internal roads','Swimming pools','Sewage treatment plants','Flooring','Grade slabs'] },
 { name:'Bridges & Tunnels', image:assetUrl(bridge.url), description:'Corrosion-free reinforcement for critical connections.', uses:['Tunnel eyes','MSE wall panels & copings','Retaining walls','Bridge decks & overlays','Noise barriers','Crash barriers & parapets'] },
 { name:'Airports, Ports & Metro', image:assetUrl(tunnel.url), description:'Built for complex transport infrastructure.', uses:['Runways','Drains','Underground water tanks','Noise barriers','Deck slabs','Non-structural walls'] },
];
export const fieldImages = [{name:'Bridge decks',image:assetUrl(bridge.url)},{name:'Warehouse flooring',image:assetUrl(warehouse.url)},{name:'Crash barriers',image:assetUrl(barrier.url)},{name:'Grade slabs',image:assetUrl(slab.url)},{name:'Roads',image:assetUrl(roads.url)},{name:'Water tanks / UG pools',image:assetUrl(water.url)},{name:'Drains',image:assetUrl(drains.url)},{name:'TBM soft eye',image:assetUrl(tunnel.url)}];
export const comparisons = [
 ['Tensile strength','600–1200 MPa','500–550 MPa'],['Density','~1900–2100 kg/m³','~7850 kg/m³'],['Corrosion resistance','Does not rust','Prone to corrosion'],['Maintenance','No maintenance','Periodic inspection'],['Thermal insulation','High','Low'],['Electrical & magnetic properties','Non-conductive, non-magnetic','Conductive, magnetic'],['Service life','75+ years','20–30 years'],
];
export const benefits = [
 ['High tensile strength','600–1200 MPa; indicative brochure values.'],['Low density','~1900–2100 kg/m³ for lighter handling.'],['Reduced thermal cracking','Thermal expansion close to concrete.'],['Ease of installation','Light and easy to cut on site.'],['Thermal insulation','High thermal insulation.'],['100% corrosion-free','Does not rust in challenging environments.'],['No coating needed','Saves coating cost and effort.'],['Non-magnetic & non-conductive','Suitable near sensitive equipment.'],['No maintenance','Saves corrosion-related upkeep cost.'],['High strength-to-weight ratio','Lighter for the same strength.'],['Highly durable','Resists chemicals and moisture.'],['Long service life','75+ years; indicative brochure value.'],
];
export const safety = ['Wear gloves, safety glasses and a dust mask.','Avoid bending on site. GFRP is strong but not ductile.','Use non-metallic tools such as rubber mallets.','Store flat on padded supports.','Cut with diamond or carbide blades. Control dust.','Follow the manufacturer’s guidelines.','Handle with care. Exposed fibres can be sharp.','Use proper lifting equipment for heavy bundles.','Secure rebar during installation.'];
export const standards = ['IS 18256:2023','IRC 137:2022','ACI 440.6','ASTM D7957','ISO 9001:2015'];
export const process = ['Fibre Creel','Resin Bath','Heated Die','Curing Oven','Puller','Cut-off Saw'];
export const faqs = [
 ['What is GFRP rebar?','Glass Fibre Reinforced Polymer rebar consists of continuous glass fibre bonded in a resin matrix, with a helical wrap for a strong grip in concrete.'],
 ['How is GFRP different from conventional steel?','GFRP is lightweight, corrosion-resistant, non-magnetic and non-conductive. Its design properties differ from steel and must be considered by a qualified structural engineer.'],
 ['Does GFRP rebar rust?','No. The brochure describes Fiberon GFRP bars as 100% corrosion-free.'],
 ['What are the main benefits of GFRP?','High tensile strength, low density, reduced thermal cracking, easy handling, thermal insulation and corrosion-free durability.'],
 ['Where can GFRP rebars be used?','Applications include roads, industrial and commercial projects, real estate, bridges and tunnels, airports, ports and metro infrastructure. Suitability must be verified for each design.'],
 ['What sizes are available at Fiberon Industries?','6, 8, 10, 12, 16, 20 and 25 mm. Straight bars are available up to 12 m; 6–8 mm coils up to 100 m.'],
 ['How are GFRP rebars manufactured?','The pultrusion process follows six stages: fibre creel, resin bath, heated die, curing oven, puller and cut-off saw. Every lot is laboratory tested before dispatch.'],
 ['How should GFRP rebars be handled and stored?','Wear protective equipment, store flat on padded supports, avoid site bending and use diamond or carbide blades with dust control for cutting.'],
 ['How can I request a quotation?','Contact Fiberon by phone, email or WhatsApp with your project type, bar diameter, estimated quantity and delivery location.'],
];
export const articles = [
 {slug:'what-is-gfrp-rebar',title:'What is GFRP rebar?',category:'MATERIALS',image:assetUrl(product.url), intro:'A closer look at the composite material changing the way we reinforce concrete.', sections:[['A composite approach to reinforcement','GFRP stands for Glass Fibre Reinforced Polymer. Continuous glass fibres are bonded within a resin matrix to form a reinforcing bar. Fiberon bars have a helical wrap that provides grip in concrete.'],['Why the material matters','The brochure highlights corrosion resistance, low density, high tensile strength and non-magnetic, non-conductive properties. These make GFRP relevant for infrastructure where moisture, chemicals or sensitive equipment create challenges.'],['Design comes first','GFRP is not a direct, like-for-like substitution for steel in every structural design. A qualified structural engineer must verify the bar size, spacing, layout, anchorage and application.']] },
 {slug:'gfrp-vs-steel',title:'GFRP vs traditional steel',category:'ENGINEERING',image:assetUrl(bridge.url),intro:'Compare strength, weight and corrosion performance—not just the initial material.',sections:[['Different material, different behaviour','Fiberon’s brochure gives indicative GFRP tensile strength of 600–1200 MPa and steel tensile strength of 500–550 MPa. Exact Fiberon specifications depend on diameter and appear on the technical specification page.'],['Weight and durability','The indicative density is ~1900–2100 kg/m³ for GFRP versus ~7850 kg/m³ for steel. GFRP does not rust, while conventional steel is prone to corrosion and needs periodic inspection.'],['An engineering decision','The brochure’s comparisons are indicative, not guaranteed project performance. A structural engineer should evaluate material behaviour, fire exposure, design standards and application.']]},
 {slug:'understanding-corrosion',title:'Understanding corrosion in construction',category:'DURABILITY',image:assetUrl(water.url),intro:'Why humidity, saline air and pollutants put conventional reinforcement at risk.',sections:[['The corrosion challenge','Bridges, highways and industrial structures are exposed to humidity, saline air and pollutants. Corrosion can lead to costly repairs, shorter service life and safety risks.'],['Reducing exposure-related upkeep','Steel reinforcement needs coatings and upkeep. GFRP does not rust, providing a different reinforcement approach for coastal, chemical and wet environments.'],['Consider the whole structure','Durability depends on the full design, concrete quality and site conditions. Corrosion-free reinforcement does not remove the need for sound structural engineering and construction practice.']]},
 {slug:'corrosion-free-benefits',title:'The benefits of corrosion-free reinforcement',category:'INSIGHTS',image:assetUrl(p12.url),intro:'Build durability into the material rather than relying on protective coatings.',sections:[['No rust, no coating','The brochure identifies Fiberon GFRP as 100% corrosion-free, with no coating needed. This can save coating effort and reduce corrosion-related upkeep.'],['More than corrosion resistance','Low density supports easy handling. High thermal insulation, non-magnetic behaviour and non-conductivity offer advantages near sensitive equipment.'],['Lifetime considerations','The brochure lists 75+ years as an indicative GFRP service life. Actual service life and lifetime cost depend on the design, environment and execution.']]},
 {slug:'modern-infrastructure',title:'GFRP in modern infrastructure',category:'APPLICATIONS',image:assetUrl(roads.url),intro:'From bridge decks to water tanks, explore the spectrum of GFRP applications.',sections:[['Connecting communities','Road applications include approach slabs, culverts, concrete pavements, retaining walls and noise barriers. Bridge and tunnel applications include bridge decks, overlays and tunnel eyes.'],['Industrial and water environments','The brochure lists underground water tanks, sewage treatment plants, chemical and wastewater plants and industrial flooring.'],['Project-specific suitability','Application lists are a starting point. Each reinforcement design must be checked against applicable standards and project requirements by a qualified engineer.']]},
 {slug:'technical-specifications',title:'Understanding GFRP specifications',category:'TECHNICAL',image:assetUrl(factory.url),intro:'Read the properties behind the product: glass content, tensile strength and bond.',sections:[['Read the diameter group','Fiberon separates 6–12 mm bars from 16–25 mm bars in its specification tables. Tensile strength values differ between these groups.'],['Look beyond strength','Glass content, transverse shear, modulus of elasticity, ultimate tensile strain, glass transition temperature, moisture absorption, alkaline resistance and bond strength all appear in the brochure.'],['Use the source','Refer to the exact technical tables and original brochure. Values may vary as per actuals; the design engineer should confirm appropriate values for each project.']]},
];
export function pageHead(title:string,description:string) { return {meta:[{title:`${title} | Fiberon Industries`},{name:'description',content:description},{property:'og:title',content:`${title} | Fiberon Industries`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}; }
export type QuantityInput = {length:number;width:number;unit:'meters'|'feet';diameter:number;spacing:number;wastage:number};
export function calculateQuantity(input:QuantityInput) {
 const p=products.find(p=>p.diameter===input.diameter);
 if(!p || !Number.isFinite(input.length) || !Number.isFinite(input.width) || !Number.isFinite(input.spacing) || !Number.isFinite(input.wastage) || input.length<=0 || input.width<=0 || input.spacing<=0 || input.wastage<0 || input.wastage>100) throw new Error('Enter positive dimensions and spacing, and wastage between 0 and 100%.');
 const factor=input.unit==='feet'?0.3048:1;
 const length=input.length*factor,width=input.width*factor, spacing=input.spacing/1000;
 const lengthBars=Math.ceil(width/spacing)+1,widthBars=Math.ceil(length/spacing)+1;
 const runningLength=lengthBars*length+widthBars*width;
 const adjustedLength=runningLength*(1+input.wastage/100);
 return {length,width,lengthBars,widthBars,totalBars:lengthBars+widthBars,runningLength,weight:runningLength*p.weight,adjustedLength,adjustedWeight:adjustedLength*p.weight};
}
