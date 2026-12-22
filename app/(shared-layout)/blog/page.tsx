

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";
import Image from "next/image";
import Link from "next/link";

export default async function BlogPage(){
    const data = await fetchQuery(api.post.getPosts)
     
    return (
        <div className="py-12">
            <div className="text-center pb-12">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                    Our Blog</h1>
                <p className="pt-4 max-w-2xl mx-auto text-xl text-muted-foreground">Insight, thoughts and trends from our team</p>
            </div>

            <div className="grid gap-6 md: grid-cols-2 lg:grid-cols-3">
                
                { data?.map((post) => (
                    <Card key={post._id} className="pt-0">
                        <div className=" relative h-48 w-full overflow-hidden">
                            <Image
                            src="https://i.pinimg.com/736x/6d/42/35/6d4235228de792d7434361198a4dfec3.jpg"
                            alt="Blog post image"
                            width={400}
                            height={400}
                            className="h-[300px] w-full object-cover rounded-t-lg"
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

        </div>
    )
}

      