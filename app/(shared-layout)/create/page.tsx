"use client"

import { postSchema } from "@/app/schemas/blog";
import { Card, CardDescription, CardHeader, CardTitle, CardContent} from "@/components/ui/card"
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FieldGroup, Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Controller } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import z from "zod";
import { useTransition } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { createBlogAction } from "@/app/actions";

export default function CreateRoute(){
    const [isPending, startTransition] = useTransition()
    const router = useRouter()
    const mutation = useMutation(api.post.createPost)
    const form = useForm({
        resolver: zodResolver(postSchema),
        defaultValues: {
            content: "",
            title: ""
        },
    });

    function onSubmit(values: z.infer<typeof postSchema>){
       startTransition(async() => {
        mutation({
            body: values.content,
            title: values.title,
        });
        console.log('hey this runs on a client side')

         await createBlogAction()

        toast.success('Blog posted')

        router.push('/')
       })  

    }



    


    
    return(
        <div className="py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Create Post</h1>
                <p className="text-xl text-muted-foreground mt-4">Share your thought....</p>
            </div>

            <Card className="w-full max-w-xl mx-auto">
                <CardHeader>
                    <CardTitle>
                        Create Blog Article
                    </CardTitle>
                    <CardDescription>
                        Create a new blog article
                    </CardDescription>
                </CardHeader>
                <CardContent>
<form onSubmit={form.handleSubmit(onSubmit, (errors) => console.log("validation errors", errors))}>                    <FieldGroup className="gap-y-4">
                 <Controller
                  name="title"
                control={form.control}
                render={({ field, fieldState}) => {
                return(
                <Field>
                    <FieldLabel>
                        Title
                    </FieldLabel>

                    <Input aria-invalid={fieldState.invalid} placeholder="Super cool title" {...field}/>
                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]}/>                                                                                                                                                                           
                    )}
                   
                </Field>
                );
            }}
            />

             <Controller
                name="content"
                control={form.control}
                render={({ field, fieldState}) => {
                return(
                <Field>
                    <FieldLabel>
                        Content
                    </FieldLabel>

                    <Textarea aria-invalid={fieldState.invalid} placeholder="super cool content" {...field}/>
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
                <span>Create Post</span>
                )}
           
            </Button>
            </FieldGroup>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}