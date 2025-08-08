import { paragraphs } from "@/lib/constants"


export const About = () => {

  return (
    <div className="p-4">
      <div className="space-y-4 font-sans text-lg text-black">
        {
          paragraphs.map((para: string, index: number) => (
            <p
              key={index}
            >
              {para}
            </p>
          ))
        }
      </div>
    </div>
  )
}
