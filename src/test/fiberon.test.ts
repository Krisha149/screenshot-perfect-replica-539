import { describe, expect, it } from 'vitest';
import { products, specifications, largeSpecifications, calculateQuantity } from '@/lib/fiberon';
describe('Brochure product values',()=>{
 it.each([[6,.065],[8,.116],[10,.175],[12,.25],[16,.45],[20,.685],[25,1.07]])('%s mm weight matches the brochure',(diameter,weight)=>{expect(products.find(p=>p.diameter===diameter)?.weight).toBe(weight)});
 it('preserves all exact small diameter technical rows',()=>{expect(specifications).toEqual([
 ['Glass content','%','≥ 75','≥ 80'],['Tensile strength','MPa','700 – 850','800 – 1100'],['Transverse shear','MPa','≥ 130','135 – 200'],['Modulus of elasticity','MPa','≥ 45,000','45,000 – 55,000'],['Ultimate tensile strain','%','≥ 1.1','≥ 1.1'],['Glass transition temperature','°C','≥ 100','101 – 115'],['Moisture absorption (short)','%','≤ 0.25','≤ 0.25'],['Moisture absorption (long)','%','≤ 1','≤ 1'],['Alkaline resistance','–','≥ 80% retained','≥ 80% retained'],['Bond strength','MPa','≥ 7.6','8 – 15']]);});
 it('preserves the unusual large diameter tensile notation',()=>{expect(largeSpecifications[1]).toEqual(['Tensile strength','MPa','550 – 650','≥ 650 – 700']);expect(largeSpecifications).toHaveLength(10)});
});
describe('Preliminary quantity calculation',()=>{
 const base={length:10,width:5,unit:'meters' as const,diameter:12,spacing:200,wastage:5};
 it('counts both directions including edge bars',()=>{const r=calculateQuantity(base);expect(r.lengthBars).toBe(26);expect(r.widthBars).toBe(51);expect(r.totalBars).toBe(77)});
 it('uses running length and the brochure kg/m value',()=>{const r=calculateQuantity(base);expect(r.runningLength).toBe(515);expect(r.weight).toBe(128.75)});
 it('adds the entered wastage percentage',()=>{const r=calculateQuantity(base);expect(r.adjustedLength).toBeCloseTo(540.75);expect(r.adjustedWeight).toBeCloseTo(135.1875)});
 it('converts feet to metres',()=>{const r=calculateQuantity({...base,length:10,width:5,unit:'feet'});expect(r.length).toBeCloseTo(3.048);expect(r.width).toBeCloseTo(1.524);expect(r.lengthBars).toBe(9);expect(r.widthBars).toBe(17)});
 it('rejects invalid dimensions and unsupported diameters',()=>{expect(()=>calculateQuantity({...base,length:0})).toThrow();expect(()=>calculateQuantity({...base,diameter:14})).toThrow();expect(()=>calculateQuantity({...base,spacing:0})).toThrow();expect(()=>calculateQuantity({...base,wastage:101})).toThrow()});
});
