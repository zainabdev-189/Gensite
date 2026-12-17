"use client"

import { Card } from "@/components/ui/card";
import { api } from "@/convex/_generated/api"
import { useQuery } from "convex/react"
import Image from "next/image";

export default function BlogPage(){
   const data = useQuery(api.post.getPosts);  
    return (
        <div className="py-12">
            <div className="text-center pb-12">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                    Our Blog</h1>
                <p className="pt-4 max-w-2xl mx-auto text-xl text-muted-foreground">Insight, thoughts and trends from our team</p>
            </div>

            <div className="grid gap-6 md: grid-cols-2 lg:grid-cols-3">
                
                { data?.map((post) => (
                    <Card key={post._id}>
                        <div>
                            <Image src="https://www.pinterest.com/pin/1087197166272144086/" alt="image" 
                            width={500}
                            height={800}
                            />
                        </div>
                    </Card> 
                ))}
                
            </div>

        </div>
    )
}

      