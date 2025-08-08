'use client'

import { ArrowUpRight } from 'lucide-react';
import { contacts } from "@/lib/constants"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { useState } from "react"




export const Contact = () => {
  const [selected, setSelected] = useState(0)
  const contact = contacts[selected]
  return (
    <div>
      <div className="grid border-b-2 divide-x-2 divide-black border-b-black grid-cols-3">
        {
          contacts.map(({ social }, index) => (
            <button
              onClick={() => setSelected(index)}
              className={cn("py-4 text-lg uppercase cursor-pointer text-black font-semibold",
                {
                  "bg-black text-white": index === selected
                })}
              key={social}>
              {social}
            </button>
          ))
        }
      </div>
      <div className="p-4 ">
        <Link href={contact.address}>
          <div className="text-lg text-black font-medium flex items-center underline">
            <h2>{contact.name}</h2>
              <ArrowUpRight />
          </div>
        </Link>
      </div>
    </div>
  )
}
