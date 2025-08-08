'use client'
import { componentStore } from "@/store/components-store";
import { Check } from "lucide-react";





export const NavBar = () => {

  const { components, open: setOpen } = componentStore();
  return (
    <header className="fixed top-0 z-40 bg-white text-black font-sans w-full border-b-2 sm:border-t-2 md:border-t-0 border-t-black border-black">
      <div className="relative group w-fit">
        <button

          className="cursor-pointer border-r-2 border-r-black px-5"
        >
          view
        </button>
        <div className="hidden group-hover:block opacity-0 bg-red-400  min-w-45 absolute -bottom-6">e</div>
        <div className="hidden group-hover:block absolute z-40 -bottom-70 border-2  bg-white min-w-45 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ">
          <ul>
            <li className="capitalize border-b-2 pl-2 p-1 cursor-pointer ">reset</li>
            {
              components.map(({ name, open, order }) => (
                <li onClick={() => setOpen(name)} key={order} className="p-1 cursor-pointer flex items-center gap-x-1 pl-2 hover:bg-neutral-100">
                  <span className="inline-flex size-6 items-center ">{
                    open && <Check className="size-4" />
                  }</span>
                  <span className="inline-flex size-6 capitalize ">{name}</span>
                </li>
              ))
            }
          </ul>
        </div>

      </div>
    </header>
  )
}
