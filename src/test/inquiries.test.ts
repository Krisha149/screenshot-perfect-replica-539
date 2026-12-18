import {describe,it,expect} from 'vitest';
import {inquirySchema,exceedsInquiryLimit,INQUIRY_WINDOW_MINUTES} from '@/lib/inquiries';
const valid={name:'Test inquiry',email:'test@example.com',phone:'9876543210',projectType:'Other',message:'Testing the inquiry validation.'};
describe('Inquiry rules',()=>{
 it('requires a ten-digit phone',()=>{expect(inquirySchema.safeParse(valid).success).toBe(true);expect(inquirySchema.safeParse({...valid,phone:'987654321'}).success).toBe(false);});
 it('requires valid email',()=>{expect(inquirySchema.safeParse({...valid,email:'not-email'}).success).toBe(false);});
 it('requires name and message',()=>{expect(inquirySchema.safeParse({...valid,name:''}).success).toBe(false);expect(inquirySchema.safeParse({...valid,message:''}).success).toBe(false);});
 it('limits to three inquiries per ten minutes',()=>{expect(exceedsInquiryLimit(2)).toBe(false);expect(exceedsInquiryLimit(3)).toBe(true);expect(INQUIRY_WINDOW_MINUTES).toBe(10);});
});
