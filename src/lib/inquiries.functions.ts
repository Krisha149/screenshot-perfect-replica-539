import { createServerFn } from '@tanstack/react-start';
import { notifyOwner } from '@lovable.dev/email-js';
import { inquirySchema } from './inquiries';
export const submitInquiry=createServerFn({method:'POST'}).inputValidator(inquirySchema).handler(async({data})=>{
 if(data.trap) return {ok:false,message:'Your inquiry could not be submitted. Please contact us by phone or WhatsApp.'};
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const id=crypto.randomUUID();
 const {error}=await supabaseAdmin.from('inquiries').insert({id,name:data.name,email:data.email,phone:data.phone,company:data.company,project_type:data.projectType,diameter:data.diameter,quantity:data.quantity,city:data.city,message:data.message});
 if(error) return {ok:false,message:error.message.includes('inquiry_rate_limit')?'You have reached 3 inquiries in 10 minutes. Please wait before submitting again.':'Your inquiry could not be saved. Please try again or contact us by phone.'};
 const submitted=new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata',dateStyle:'medium',timeStyle:'short'});
 const text=[`Full name: ${data.name}`,`Email: ${data.email}`,`Phone: ${data.phone}`,`Company: ${data.company||'-'}`,`Project type: ${data.projectType}`,`Required rebar diameter: ${data.diameter||'-'}`,`Estimated quantity: ${data.quantity||'-'}`,`City / location: ${data.city||'-'}`,`Submitted: ${submitted} IST`,'',`Message:`,data.message].join('\n');
 const result=await notifyOwner({subject:'New Fiberon website inquiry',text,replyTo:data.email},{apiKey:process.env['LOVABLE_API_KEY'],idempotencyKey:`inquiry-${id}`});
 console.log('owner notification',JSON.stringify(result));
 // Delivery success is shown only after a real send.
 if(!result.sent) return {ok:false,message:'Your inquiry has been saved, but email delivery failed. Please contact us by phone or WhatsApp.'};
 await supabaseAdmin.from('inquiries').update({email_sent:true}).eq('id',id);
 return {ok:true,message:''};
});
