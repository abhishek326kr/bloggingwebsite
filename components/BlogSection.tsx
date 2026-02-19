
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BlogCard from "./BlogCard";
import { getLatestPosts } from "@/lib/blog-data";

export default async function BlogSection() {
    const posts = await getLatestPosts(6);

    return (
        <section className="py-24 bg-black relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-neon-green/5 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] -z-10" />

            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
                    <div className="space-y-4 max-w-2xl">
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                            Latest Insights & <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-blue-500">
                                Market Research
                            </span>
                        </h2>
                        <p className="text-gray-400 text-lg">
                            Stay ahead of the market with our expert analysis, algorithm strategies, and AI trading research.
                        </p>
                    </div>
                    <Link
                        href="/blog"
                        className="group flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full hover:bg-neon-green/10 hover:border-neon-green/50 hover:text-neon-green transition-all"
                    >
                        <span className="font-semibold">View All Articles</span>
                        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post, index) => (
                        <BlogCard key={post.id} post={post} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
