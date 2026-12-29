
import { buttonVariants } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { fetchQuery, preloadQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { connection } from "next/server"
import { Separator } from "@/components/ui/separator";
import { CommentSection } from "@/components/web/CommentSection";
import { Metadata } from "next";
import { PostPresence } from "@/components/web/PostPresence";
import { getToken } from "@/lib/auth-server";
import { redirect } from "next/navigation";
interface PostIdRouteprops {
    params: Promise<{
        blogId: Id <"posts">
    }>
}

export async function generateMetadata({params}: PostIdRouteprops): 
Promise<Metadata> {
    const {blogId} = await params

    await connection()

    const post = await fetchQuery(api.post.getPostById, { postId: blogId })

    if(!post) {
        return {
            title: "Post not found",
        }
    }

    return {
        title: post.title,
        description: post.body,
    }
}


export default async function PostIdRoute({ params }: PostIdRouteprops){
    const { blogId } = await params

    const token = await getToken()

    const [post, preloadedComments, UserId] = await Promise.all([
          await fetchQuery(api.post.getPostById, { postId: blogId }),
          await preloadQuery(
        api.comments.getCommentsByPostId, 
        {
        postId: blogId,
    }),

    await fetchQuery(api.presence.getUserId, {}, { token })
    ])

    await connection()

    if (!UserId) {
        return redirect("/auth/login")
    }
   

    if(!post) {
        return <div><h1 className="text-6xl font-extrabold text-red-500 py-20">No post found</h1></div>
    }
    return (
        <div className="max-w-3xl mx-auto py-8 px-4 animate-in fade-in
        duration-500 relative
        ">
            <Link className={buttonVariants({variant: "ghost", className: "mb-4"})} href="/blog">
            <ArrowLeft className="size-4"/>
            Back to post
            </Link>

            <div className="relative w-full h-[400px] mb-8 rounded-xl 
            overflow-hidden shadow-sm
            ">
                <Image src={post.imageUrl ?? 
                    "https://i.pinimg.com/736x/6d/42/35/6d4235228de792d7434361198a4dfec3.jpg"} 
                    alt={post.title} 
                    fill
                    className="object-cover hover:scale-105 transition-transform"
                    />
            </div>
            

            <div className="space-y-4 flex flex-col">
                <h1 className="text-4xl font-bold tracking-tight text-foreground">{post.title}</h1>
            
            <div className="flex items-center gap-2">
                <p className="text-sm text-muted-foreground">
                Posted on: {" "}
                {new Date(post._creationTime).toLocaleDateString("en-US")}
                </p>
            {UserId && <PostPresence roomId={post._id} userId={UserId}/>}
            
            </div>

            </div>
                <Separator className="my-8"/>
            <p className="text-lg leading-relaxed text-foreground/90 whitespace-pre-wrap">{post.body}</p>

            <Separator className="my-8"/>

            <CommentSection preloadedComments={preloadedComments}/>
        </div>
    )
}

