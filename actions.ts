"use server";
import {redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
export async function signUp(formData:FormData) {
 const email=String(formData.get("email")||"").trim(), password=String(formData.get("password")||""), dob=String(formData.get("date_of_birth")||"");
 if(!email||password.length<12||!dob||formData.get("adult_confirmation")!=="on") redirect("/signup?error=check");
 const birth=new Date(dob+"T00:00:00Z"); if(Number.isNaN(birth.getTime())) redirect("/signup?error=check");
 const now=new Date(); let age=now.getUTCFullYear()-birth.getUTCFullYear();
 if(now.getUTCMonth()<birth.getUTCMonth()||(now.getUTCMonth()===birth.getUTCMonth()&&now.getUTCDate()<birth.getUTCDate())) age--;
 if(age<18) redirect("/signup?error=check");
 const supabase=await createClient();
 const {error}=await supabase.auth.signUp({email,password,options:{data:{date_of_birth:dob,adult_declaration:true}}});
 if(error) redirect("/signup?error=signup");
 redirect("/signup?success=check-email");
}
export async function signIn(formData:FormData) {
 const supabase=await createClient();
 const {error}=await supabase.auth.signInWithPassword({email:String(formData.get("email")||"").trim(),password:String(formData.get("password")||"")});
 if(error) redirect("/login?error=invalid"); redirect("/dashboard");
}
export async function signOut(){const supabase=await createClient();await supabase.auth.signOut();redirect("/");}
