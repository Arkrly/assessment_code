import React, { useState, useEffect, useRef } from 'react';

/**
 * A generic wrapper that makes its children draggable.
 * Applies transform: translate(x,y) to move the element.
 */
export const DraggableWrapper = ({ 
  children, 
  defaultPosition = { x: 0, y: 0 }, 
  className, 
  style, 
  dragHandleSelector 
}) => {
  const [position, setPosition] = useState(defaultPosition);
  const [isDragging, setIsDragging] = useState(false);
  // Store the initial mouse offset relative to the element's origin
  const dragStartRef = useRef({ x: 0, y: 0 });
  const nodeRef = useRef(null);

  const handleMouseDown = (e) => {
    // If a specific handle selector is provided, check if the click is inside it
    if (dragHandleSelector) {
        if (!e.target.closest(dragHandleSelector)) return;
    }
    
    // Safety check: Don't drag if clicking buttons, inputs, or other interactive elements
    // unless they are the explicit drag handle.
    const tagName = e.target.tagName;
    if (tagName === 'BUTTON' || tagName === 'INPUT' || tagName === 'SELECT' || tagName === 'TEXTAREA') {
        return;
    }
    
    // CRITICAL for Toolbar: Don't drag if the target is itself draggable (like the nodes)
    if (e.target.closest('[draggable="true"]')) return;

    setIsDragging(true);
    
    // We calculate movement delta. 
    // We don't need element offsetLeft/Top because we rely on transform delta.
    dragStartRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y
    };
    
    // Prevent default to stop text selection, but be careful not to break focus
    e.preventDefault(); 
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;
      
      const newX = e.clientX - dragStartRef.current.x;
      const newY = e.clientY - dragStartRef.current.y;
      
      setPosition({ x: newX, y: newY });
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div
      ref={nodeRef}
      onMouseDown={handleMouseDown}
      className={className}
      style={{
        position: 'absolute', // Enforce absolute positioning usually needed for dragging
        ...style,
        // Append our translation to any existing transform
        transform: `${style?.transform || ''} translate(${position.x}px, ${position.y}px)`,
        cursor: isDragging ? 'grabbing' : (style?.cursor || 'grab'),
        touchAction: 'none' // Help with touch devices
      }}
    >
      {children}
    </div>
  );
};
