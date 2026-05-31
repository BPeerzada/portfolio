import { PythonProject } from "@/lib/python-projects";
import { ArrowUpRight, Calendar, FileCode2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { TechIconRow } from "./TechIcon";

interface PythonProjectCardProps {
    project: PythonProject;
    className?: string;
}

export function PythonProjectCard({ project, className }: PythonProjectCardProps) {
    return (
        <a
            href={project.colabLink}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
                "group relative block rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-yellow-500/50 dark:hover:border-yellow-500/50",
                className
            )}
        >
            {/* Corner Decorative Accent */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-yellow-500/10 to-amber-500/0 rounded-tr-2xl -z-10 group-hover:from-yellow-500/20 transition-all duration-300" />

            <div className="flex flex-col h-full">
                <div className="mb-4">
                    <div className="flex items-center justify-between mb-3">
                        {/* Always include python tag dynamically to ensure the python icon is displayed */}
                        <TechIconRow tags={["Python", ...project.tags.slice(0, 3)]} />
                        
                        <div className="flex items-center text-neutral-500 dark:text-neutral-400 text-xs">
                            <Calendar className="w-3.5 h-3.5 mr-1" />
                            {new Date(project.date).toLocaleDateString("en-US", {
                                month: "short",
                                year: "numeric"
                            })}
                        </div>
                    </div>

                    <div className="flex items-start gap-2.5 mb-2">
                        <FileCode2 className="w-5 h-5 text-yellow-500 mt-1 shrink-0" />
                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white group-hover:text-yellow-600 dark:group-hover:text-yellow-400 transition-colors line-clamp-2">
                            {project.title}
                        </h3>
                    </div>
                </div>

                <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-6 line-clamp-3 flex-grow">
                    {project.description}
                </p>

                <div className="flex items-center text-sm font-semibold text-yellow-600 dark:text-yellow-400 mt-auto group-hover:text-yellow-700 dark:group-hover:text-yellow-300 transition-colors">
                    Run in Google Colab
                    <ArrowUpRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
            </div>
        </a>
    );
}
