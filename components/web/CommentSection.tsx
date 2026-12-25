"use client"

import { MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader } from "../ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { commentSchema } from "@/app/schemas/comment";
import { Field, FieldLabel, FieldError, } from "../ui/field";
import { Controller } from "react-hook-form";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { useParams } from "next/navigation";
import { Id } from "@/convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";
import z from "zod";
import { Loader2 } from "lucide-react";
import { useTransition } from "react";


interface iAppProps {
    comments: {
        _id: Id<"comments">;
        _creationTime: number;
        body: string;
        authorId: string;
        postId: Id<"posts">;
        authorName: string;
    } []

    
}


export function CommentSection({ comments }: iAppProps){
    const [isPending, startTransition] = useTransition()
    const params = useParams<{ blogId: Id<"posts"> }>()
    const createComment = useMutation(api.comments.createComment)
    const form = useForm<z.infer<typeof commentSchema>>({
        resolver: zodResolver(commentSchema),
        defaultValues: {
            body: "",
            postId: params.blogId,
            
        }
    });

   async function onSubmit(data: z.infer<typeof commentSchema>){
       startTransition(async() => {
         try {
            await createComment(data);
            form.reset()
            toast.success("comment posted")
        } catch {
            toast.error("Failed to create post")
        }
       })
    }

    return (
        <Card>
            <CardHeader className="flex flex-row items-center gap-2 border-b">
                <MessageSquare className="size-5"/>
                <h2 className="text-xl font-bold">5 comments</h2>
            </CardHeader>

            <CardContent>
                <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)} >
                     <Controller name="body"
            control={form.control}
            render={({ field, fieldState}) => {
                return(
                <Field>
                    <FieldLabel>
                        Comment
                    </FieldLabel>

                    <Textarea aria-invalid={fieldState.invalid} placeholder="Share your opinion..." {...field}/>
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

                </form>

                {JSON.stringify(comments)}
            </CardContent>
        </Card>
    )
}