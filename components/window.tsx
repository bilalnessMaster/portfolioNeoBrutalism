'use client'
import { cn } from "@/lib/utils";
import { Profile } from "./profile";
import { componentStore } from "@/store/components-store";
import { useState } from "react";
import { About } from "./about";
import { Contact } from "./contact";
import { Skills } from "./skills";
import { Graghics } from "./graphic";
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Projects } from "./projects";
import { Footer } from "./footer";


export const components = {
  "profile": Profile,
  "about": About,
  "contact": Contact,
  "skills": Skills,
  "graphics": Graghics,
  "projects": Projects,
  "footer" : Footer,
}

interface Props {
  className: string;
  componentName: keyof typeof components;
  order: number;
}

export const Window = ({ order, className, componentName }: Props) => {

  const [hide, setHide] = useState(false)
  const { close } = componentStore();
  const Component = components[componentName]

  return (
    <div className={cn("relative font-sans bg-white border-2 hover:-translate-2 transition-all duration-200 dactive:cursor-grabbing hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-black",)}>
      <div className={cn(" text-black uppercase font-semibold text-xl border-b-2 h-10 flex justify-between items-center pl-3 border-b-black", className, { "border-b-0": hide })}>
        <h1 >{componentName}</h1>
        <div className="h-12 flex items-center ">
          <button
            onClick={() => setHide(!hide)}
            className="h-10 px-4 border-l-2 cursor-pointer border-l-black inline-flex items-center justify-center">-</button>
          <button
            onClick={() => close(componentName)}
            className="h-10 px-4 border-l-2 cursor-pointer border-l-black inline-flex items-center justify-center">X</button>
        </div>
      </div>
      <div className={cn("relative overflow-hidden transition-all duration-200", { "h-0": hide })}>
        <Component />
      </div>
    </div>
  )
}
