import { components } from '@/components/window';
import { create } from 'zustand'

type component = {
  name: keyof typeof components,
  open: boolean,
  className: string,
  order: number,
}

interface Props {
  components: component[];
  close: (value: string) => void;
  open: (value: string) => void;
}


export const componentStore = create<Props>((set, get) => ({

  components: [
    {
      name: "profile",
      className: "bg-[#FFC604]",
      open: true,
      order: 1
    },
    {
      name: "about",
      className: "bg-[#FEE1DB]",
      open: true,
      order: 2
    },
    {
      name: "contact",
      className: "bg-[#EBFFCB]",
      open: true,
      order: 3
    },
    {
      name: "skills",
      className: "bg-[#30AA5A]",
      open: true,
      order: 4
    },
    {
      name: "projects",
      className: "bg-[#5294FF]",
      open: true,
      order: 5
    },
    {
      name: "graphics",
      className: "bg-[#66FF52]",
      open: true,
      order: 6
    },
    {
      name: "footer",
      className: "bg-[#d88eff]",
      open: true,
      order: 7
    },
  ],
  close: (componentName) => {
    const { components } = get()
    const filterComponents = components.map((component) => {
      if (component.name == componentName) {
        return {
          ...component,
          open: false
        }
      }
      return {
        ...component
      }
    })
    set({ components: filterComponents })
  },
  open: (componentName) => {

    const { components } = get()
    const filterComponents = components.map((component) => {
      if (component.name == componentName) {
        return {
          ...component,
          open: !component.open
        }
      }
      return {
        ...component
      }
    })
    set({ components: filterComponents })
  }

}))
