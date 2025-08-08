import Image from "next/image"

export const Profile = () => {


  return (
    <div className="flex items-center gap-x-3 p-4 capitalize ">
      <span className="size-14  rounded-full border-2 border-black inline-flex bg-neutral-100 overflow-hidden">
        <Image src={'/me.jpg'} alt="profile picture" width={400} height={400} className="object-cover  grayscale size-14 rounded-full  " />
      </span>
      <div className="-space-y-1">
        <h1 className="text-xl font-medium text-black ">bilal habib allah</h1>
        <p className="text-base text-neutral-700">full stack web developer</p>
      </div>
    </div>
  )
}
