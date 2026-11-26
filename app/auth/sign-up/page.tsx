"use client";

import { signUpSchema } from "@/app/schemas/auth";
import { Card,
     CardContent, 
     CardDescription, 
     CardHeader, 
     CardTitle } from "@/components/ui/card";
import { FieldGroup, Field, FieldLabel, FieldError} from "@/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"


export default function SignUpPage(){

const form = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
        email: "",
        name: "",
        password: "" 
    }
});

return (
      
    <Card>
      <CardHeader>
        <CardTitle>Sign up</CardTitle>
        <CardDescription>Create an account</CardDescription>
      </CardHeader>
      <CardContent>
        <form >
         <FieldGroup>
            <Controller name="name"
            control={form.control}
            render={({ field, fieldState}) => {
                return(
                <Field>
                    <FieldLabel>
                        Full Name
                    </FieldLabel>

                    <input placeholder="John Doe" {...field}/>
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

                    <input placeholder="john@doe.com" {...field}/>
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

                    <input placeholder="******" type="password" {...field}/>
                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]}/>                                                                                                                                                                           
                    )}
                   
                </Field>
                );
            }}
            />

            <button>
                Sign up
            </button>
         </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );

    
}




 
