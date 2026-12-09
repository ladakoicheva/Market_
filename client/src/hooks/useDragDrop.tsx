import React, { useEffect, useRef, useState } from 'react'

export default function useDragDrop() {

  const [isDraggable, setIsDraggable] = useState(false);
  const dragElemRef = useRef<HTMLDivElement | null>(null);
  const coordRef = useRef({ offsetX: 0, offsetY: 0, x: 0, y: 0 });




  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {


    dragElemRef.current = e.currentTarget;

    const rect = dragElemRef.current.getBoundingClientRect();

    coordRef.current = {
      ...coordRef.current,
      offsetX: e.clientX - rect.left, //на сколько сместить курсор в пикселях по х
      offsetY: e.clientY - rect.top,//на сколько сместить курсор в пикселях по y

      x: rect.left, //текущие координаты дива относительно экрана начиная от верхнего левого угла
      y: rect.top,
    }

    console.log(coordRef.current);

    setIsDraggable(true);

  }


  useEffect(() => {

    if (!isDraggable) return;


    const onMouseMove = (e: PointerEvent) => {

      const element = dragElemRef.current;
      if (!element) return;

      //текущие координаты относительно левого верхнего угла

      const currentCoordX = e.clientX - coordRef.current.offsetX;
      const currentCoordY = e.clientY - coordRef.current.offsetY;



      element.style.zIndex = '100'
      
      
      element.style.transform = `translate(${currentCoordX - coordRef.current.x}px, ${currentCoordY - coordRef.current.y}px)`



    }

    const onMouseUp = () => {
      const element = dragElemRef.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();

      element.style.top = `${rect.top}px`;
      element.style.left = `${rect.left}px`;
      element.style.bottom = 'auto';
      element.style.right = 'auto';
      element.style.transform = 'none';

      setIsDraggable(false);
      dragElemRef.current = null;
      coordRef.current = { offsetX: 0, offsetY: 0, x: 0, y: 0 };

    }

    document.addEventListener('pointermove', onMouseMove);
    document.addEventListener('pointerup', onMouseUp);


    return () => {
      document.removeEventListener('pointermove', onMouseMove);
      document.removeEventListener('pointerup', onMouseUp)
    }


  }, [isDraggable])



  return (
    {
      dragElemRef,
      onMouseDown,

    }
  )
}
