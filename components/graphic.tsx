
'use client'
import { motion } from "motion/react"

import Image from "next/image"
import { useRef } from "react"

export const Graghics = () => {

  const constraintsRef = useRef(null)

  return (
    <div ref={constraintsRef} className="min-h-85 w-full ">
      <motion.div drag >
        <Image src={'/svg/sphere.svg'} alt={'sphere'}  className="pointer-events-none" width={150} height={100} />
      </motion.div>
      <motion.div drag className="absolute top-34 right-1/2" >
        <Image src={'/svg/circle.svg'} alt={'cicrle'} className="pointer-events-none" width={150} height={100} />
      </motion.div>
      <motion.div drag className="absolute top-4 right-27" >
        <Image src={'/svg/triangle.svg'} alt={'cicrle'}   className="pointer-events-none" width={150} height={100} />
      </motion.div>
    </div>
  )
}
