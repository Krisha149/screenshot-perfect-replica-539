import { z } from 'zod';
export const inquirySchema = z.object({
 name:z.string().trim().min(2).max(100), email:z.string().trim().email().max(255).transform(v=>v.toLowerCase()),
 phone:z.string().trim().regex(/^\d{10}$/, 'Enter a 10-digit phone number.'), company:z.string().trim().max(150).default(''),
 projectType:z.enum(['Roads & Highways','Industrial / Commercial','Real Estate','Bridges & Tunnels','Airports, Ports & Metro','Other']),
 diameter:z.enum(['','6 mm','8 mm','10 mm','12 mm','16 mm','20 mm','25 mm','Need guidance']).default(''),
 quantity:z.string().trim().max(100).default(''),city:z.string().trim().max(150).default(''),message:z.string().trim().min(10).max(2000),trap:z.string().max(200).default(''),
});
export const INQUIRY_LIMIT=3;
export const INQUIRY_WINDOW_MINUTES=10;
export function exceedsInquiryLimit(count:number){return count>=INQUIRY_LIMIT;}
