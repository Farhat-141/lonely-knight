import React from 'react'
import Square from './Square'
import { useDrop } from 'react-dnd'
import { ItemTypes } from './Constants'
import { canMoveKnight, moveKnight } from './Game'

export default function BoardSquare({ x, y, children }) {
  const black = (x + y) % 2 === 1
  
  // ✅ Move useDrop INSIDE the component
  const [{ isOver, canDrop }, drop] = useDrop(
    () => ({
      accept: ItemTypes.KNIGHT,
      drop: () => moveKnight(x, y),
      canDrop: () => canMoveKnight(x, y),  // ✅ Add this
      collect: (monitor) => ({
        isOver: !!monitor.isOver(),
        canDrop: !!monitor.canDrop()
      })
    }),
    [x, y]
  )

  return (
    <div
      ref={drop}  // ✅ Connect the drop target
      style={{
        position: 'relative',
        width: '100%',
        height: '100%'
      }}
    >
      <Square black={black}>{children}</Square>
      
      {/* ✅ Show overlay when hovering */}
      {isOver && !canDrop && <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'red', opacity: 0.5 }} />}
      {!isOver && canDrop && <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'yellow', opacity: 0.5 }} />}
      {isOver && canDrop && <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'green', opacity: 0.5 }} />}
    </div>
  )
}