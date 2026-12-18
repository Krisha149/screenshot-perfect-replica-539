ALTER FUNCTION public.limit_inquiries() SECURITY DEFINER;
REVOKE ALL ON FUNCTION public.limit_inquiries() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.limit_inquiries() TO service_role;
REVOKE INSERT ON public.inquiries FROM anon, authenticated;
GRANT INSERT(name,email,phone,company,project_type,diameter,quantity,city,message) ON public.inquiries TO anon, authenticated;