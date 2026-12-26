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
import { useMutation, usePreloadedQuery, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";
import z from "zod";
import { Loader2 } from "lucide-react";
import { useTransition } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "../ui/separator";
import { Preloaded } from "convex/react";


export function CommentSection(props: {
    preloadedComments: Preloaded<typeof api.comments.getCommentsByPostId>
}){
    const params = useParams<{ blogId: Id<"posts"> }>()
    const data = usePreloadedQuery(props.preloadedComments)
    const [isPending, startTransition] = useTransition()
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

    if (data === undefined) {
        return <p>loading...</p>
    }

    return (
        <Card>
            <CardHeader className="flex flex-row items-center gap-2 border-b">
                <MessageSquare className="size-5"/>
                <h2 className="text-xl font-bold">{data.length} comments</h2>
            </CardHeader>

            <CardContent className="space-y-8">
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
                <span>Comment</span>
                )}
           
            </Button>

                </form>

                {data?.length > 0 && <Separator/>}

                <section className="space-y-6">
                    {data?.map((comment) => (
                        <div key={comment._id} className="flex gap-4">
                            <Avatar>
                                <AvatarImage 
                                src={`https://avatar.vercel.sh/${comment.authorName}`}
                                alt={comment.authorName}/>
                                <AvatarFallback>
                                    {comment.authorName.slice(0, 2).toUpperCase()}
                                </AvatarFallback>
                            </Avatar>

                            <div className="flex-1 space-y-1">
                                <div className="flex items-center justify-between">
                                    <p className="font-semibold text-sm">{comment.authorName}</p>
                                    <p className="text-muted-foreground text-xs">
                                        {new Date(comment._creationTime).toLocaleString(
                                        "en-US"
                                    )}</p>
                                </div>

                                <p className="text-sm text-foreground/90 whitespace-pre-wrap leading-relaxed">{comment.body}</p>

                            </div>
                        </div>
                    ))}
                </section>
            </CardContent>
        </Card>
    )
}