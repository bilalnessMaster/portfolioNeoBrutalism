'use client'
import { skills } from "@/lib/constants"
import Image from "next/image"
import { useState } from "react"


export const Skills = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)
  return (
    <div className="relative">
      <div className="grid grid-cols-3 divide-y-2 divide-x-2">
        {skills.map(({ name, href }, index) => (
          <div
            key={index}
            className="group hover:-translate-x-[4px] hover:-translate-y-[4px] hover:border-2 bg-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] min-h-32 flex items-center justify-center border-black last:border-b-2 last:border-r-2 transition-transform"
            onMouseEnter={() => setHoveredSkill(name)}
            onMouseLeave={() => setHoveredSkill(null)}
          >
            <Image src={href} alt={name} width={50} height={50} />
          </div>
        ))}
      </div>

      {hoveredSkill && (
        <div className="fixed bottom-0 right-0 text-sm bg-white px-4  border-2 border-black shadow z-50 text-black capitalize">
          {hoveredSkill}
        </div>
      )}
    </div>)
}
