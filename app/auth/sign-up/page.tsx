"use client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { signUpSchema } from "@/app/schemas/auth";
import { Card,
     CardContent, 
     CardDescription, 
     CardHeader, 
     CardTitle } from "@/components/ui/card";
import { FieldGroup, Field, FieldLabel, FieldError} from "@/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod"  
import { Controller, useForm } from "react-hook-form"
import { authClient } from "@/lib/auth-client";
import z from "zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useTransition } from "react";
import { Loader2 } from "lucide-react";


export default function SignUpPage(){
const [isPending, startTransition] = useTransition()
const router = useRouter()
const form = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
        email: "",
        name: "",
        password: "" 
    }
});



async function onSubmit(data: z.infer<typeof signUpSchema>) {

  startTransition(async() => {
     await authClient.signUp.email({
       email: data.email,
       name: data.name,
       password: data.password,
        fetchOptions:{
      onSuccess: () => {
        toast.success('Account created successfully');
        router.push('/')
      },
      onError: (error) => {
        toast.error(error.error.message)
      },
    },
     });
  })


}



return (
      
    <Card>
      <CardHeader>
        <CardTitle>Sign up</CardTitle>
        <CardDescription>Create an account to get started</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)}>
         <FieldGroup>
            <Controller name="name"
            control={form.control}
            render={({ field, fieldState}) => {
                return(
                <Field>
                    <FieldLabel>
                        Full Name
                    </FieldLabel>

                    <Input aria-invalid={fieldState.invalid} placeholder="John Doe" {...field}/>
                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]}/>                                                                                                                                                                           
                    )}
                   
                </Field>
                );
            }}
            />

            <Controller name="email"
            control={form.control}
            render={({ field, fieldState}) => {
                return(
                <Field>
                    <FieldLabel>
                        Email
                    </FieldLabel>

                    <Input aria-invalid={fieldState.invalid} placeholder="john@doe.com" {...field}/>
                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]}/>                                                                                                                                                                           
                    )}
                   
                </Field>
                );
            }}
            />

            <Controller name="password"
            control={form.control}
            render={({ field, fieldState}) => {
                return(
                <Field>
                    <FieldLabel>
                        Password
                    </FieldLabel>

                    <Input aria-invalid={fieldState.invalid} placeholder="******" type="password" {...field}/>
                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]}/>                                                                                                                                                                           
                    )}
                   
                </Field>
                );
            }}
            />
       <Button type="submit" className="w-full" disabled={isPending}>{isPending ? (
                <>
                <Loader2 className="size-4 animate-spin"/>
                <span>Loading...</span>
                </>
            ) : (
                <span>Sign up</span>
                )}
           
            </Button>
         </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );

    
}




 
