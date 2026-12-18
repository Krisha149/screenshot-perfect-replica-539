import { createServerFn } from '@tanstack/react-start';
import { inquirySchema } from './inquiries';
export const submitInquiry=createServerFn({method:'POST'}).inputValidator(inquirySchema).handler(async({data})=>{
 if(data.trap) return {ok:false,message:'Your inquiry could not be submitted. Please contact us by phone or WhatsApp.'};
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {error}=await supabaseAdmin.from('inquiries').insert({name:data.name,email:data.email,phone:data.phone,company:data.company,project_type:data.projectType,diameter:data.diameter,quantity:data.quantity,city:data.city,message:data.message});
 if(error) return {ok:false,message:error.message.includes('inquiry_rate_limit')?'You have reached 3 inquiries in 10 minutes. Please wait before submitting again.':'Your inquiry could not be saved. Please try again or contact us by phone.'};
 // Email connection was declined. Never report delivery success for a stored-only inquiry.
 return {ok:false,message:'Your inquiry has been saved, but email delivery failed. Please contact us by phone or WhatsApp.'};
});
