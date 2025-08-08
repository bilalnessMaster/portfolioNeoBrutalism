import { projects } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { ChevronDown, ChevronUp } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

export const Projects = () => {

  return (
    <section className="w-full space-y-6 ">
      <List />
    </section>
  )
}

const List = () => {
  return (
    <div className="font-medium divide-y-2 divide-black text-secondary font-sans ">
      {
        projects.map((project: typeof projects[0], index: number) => (
          <Project {...project} key={index} />
        ))
      }
    </div>
  )
}

interface Props {
  images: string[];
  description: string;
  technologies: string[];
  name: string;
  live?: string | null;
}

const Project = ({ images, technologies, live, description, name }: Props) => {
  const [href, setHref] = useState(images[0])
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <div className=" absolute z-20 border-black border-b-2 min-h-75 grid grid-cols-4 opacity-0">
        {
          images.map((image: string, index) => (
            <div onMouseEnter={() => setHref(image)} className="cursor-pointer flex-1 h-75" key={index}>
              <Image
                src={image}
                width={1920}
                height={1080}
                alt="main image"
                className="objet-cover  "

              />
            </div >
          ))
        }
      </div>
      <div className="border-black border-b-2 min-h-75 ">
        <Image
          src={href}
          width={1920}
          height={1080}
          alt="main image"
          className="objet-cover h-75 "

        />
      </div>
      <ul className="flex items-center text-black gap-x-2 divide-x-2 z-10">
        <li onClick={()=>setOpen(!open)} className="px-7 bg-pink-400 capitalize py-3 font-medium flex items-center justify-center gap-x-1 ">
          <span>
            {name}
          </span>
          <span>
            {
              open ?
                <ChevronDown className="size-4 " />
                :
                <ChevronUp className="size-4 " />
            }
          </span>
        </li>
        {
          technologies.map((tech: string, index: number) => (
            <li key={index} className={cn("flex-1 flex items-center justify-center py-3 ")}>
              {tech}
            </li  >
          ))
        }
      </ul>

      {
        open && (
          <p className="border-t-2 border-black text-base text-black px-2 py-3">

            {description}
          </p>
        )
      }

    </div>
  )
}


