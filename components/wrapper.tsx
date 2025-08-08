'use client'
import { DndContext } from '@dnd-kit/core';
import { componentStore } from "@/store/components-store"
import { SortableContext } from '@dnd-kit/sortable';
import { Window } from "./window"

export const Wrapper = () => {

  const { components } = componentStore();
  const componentsOrdre = components.map((comp) => comp.name)
  return (
    <DndContext>
      <SortableContext items={componentsOrdre}>

        <div className="px-5 flex justify-center">
          <div className="max-w-xl space-y-4">
            {
              components.filter(({ open }) => open).map(({ name, className, order }) => (
                <Window className={className} componentName={name} key={order} order={order} />
              ))
            }
          </div>
        </div>

      </SortableContext>
    </DndContext>

  )
}
