

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { connection } from "next/server";
import { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";

export const metadata: Metadata = {
    title: "Blog | ",
    description: "Read our latest articles and insights.",
    category: "Web development",
    authors: [{name: "Zainab Abiola"}]
}

export default async function BlogPage(){
    
     
    return (
         
        

        <div className="py-12">
            <div className="text-center pb-12">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                    Our Blog</h1>
                <p className="pt-4 max-w-2xl mx-auto text-xl text-muted-foreground">Insight, thoughts and trends from our team</p>
            </div>

           {/* <Suspense fallback={<SkeletonLoadingUi />}> */}
            <LoadList/>
           {/* </Suspense> */}

        </div>
    )
}

 async function LoadList(){
    "use cache";
    cacheLife("hours")
    cacheTag("blog")
    const data = await fetchQuery(api.post.getPosts)

    return(
         <div className="grid gap-6 md: grid-cols-2 lg:grid-cols-3">
                
                { data?.map((post) => (
                    <Card key={post._id} className="pt-0">
                        <div className=" relative h-48 w-full overflow-hidden">
                            <Image
                            src={
                                post.imageUrl ??
                                "https://i.pinimg.com/736x/6d/42/35/6d4235228de792d7434361198a4dfec3.jpg"
                            }
                            alt="Blog post image"
                            width={400}
                            height={400}
                            className="h-[300px] w-full object-cover rounded-t-lg object-cover"
                            />
                        </div>

                        <CardContent>
                            <Link href={`/blog/${post._id}`}></Link>
                            <h1 className="text-2xl font-bold hover:text-primary">{post.title}</h1>
                            <p className="text-muted-foreground line-clamp-3">{post.body}</p>
                        </CardContent>
                        <CardFooter>
                            <Link className={buttonVariants({
                                className: 'w-full'
                            })} href={`/blog/${post._id}`}>
                            Read more
                            </Link>
                        </CardFooter>
                    </Card> 
                ))}
                
            </div>
    )
 }  
 
 function SkeletonLoadingUi(){
    return(
    <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => ( <div className="flex flex-col space-y-3" key={i}>
                <Skeleton className="h-48 w-full rounded-xl"/>
                <div className="space-y-2 flex flex-col">
                    <Skeleton className="h-6 w-3/4"/>
                    <Skeleton className="h-4 w-full"/>
                    <Skeleton className="h-4 w-2/"/>

                </div>
            </div>

            ))
        }

            
           </div>
    )
 }