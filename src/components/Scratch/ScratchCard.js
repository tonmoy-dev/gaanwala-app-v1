import React,{useRef, useEffect, useState} from 'react';


const ScratchCard = () => {
  const canvasRef = useRef(null);
  const [canvasPosition, setCanvasPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Set the dimensions of the canvas
    canvas.width = 450;
    canvas.height = 300;

    // Get the position of the canvas on the page
    const canvasRect = canvas.getBoundingClientRect();
    setCanvasPosition({ x: canvasRect.left, y: canvasRect.top });

    // Draw the scratch layer on top of the image
    const image = new Image();
    image.src = '/assets/images/gift_box.webp';
    image.onload = () => {
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'destination-out';
    };

    let isDrawing = false;

    const getEventPosition = (e) => {
      // For touch events, get the position of the first touch
      if (e.touches) {
        return {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }
      // For mouse events, get the position of the mouse cursor
      return {
        x: e.clientX,
        y: e.clientY,
      };
    };

    const handleMouseDown = (e) => {
      e.preventDefault();
      isDrawing = true;
      ctx.beginPath();
      const { x, y } = getEventPosition(e);
      ctx.arc(x - canvasPosition.x, y - canvasPosition.y, 20, 0, 2 * Math.PI);
      ctx.fill();
    };

    const handleMouseMove = (e) => {
      e.preventDefault();
      if (isDrawing) {
        ctx.beginPath();
        const { x, y } = getEventPosition(e);
        ctx.arc(x - canvasPosition.x, y - canvasPosition.y, 20, 0, 2 * Math.PI);
        ctx.fill();
      }
    };

    const handleMouseUp = () => {
      isDrawing = false;
    };

    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseup', handleMouseUp);
    canvas.addEventListener('touchstart', handleMouseDown);
    canvas.addEventListener('touchmove', handleMouseMove);
    canvas.addEventListener('touchend', handleMouseUp);

    // Clean up event listeners when the component unmounts
    return () => {
      canvas.removeEventListener('mousedown', handleMouseDown);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseup', handleMouseUp);
      canvas.removeEventListener('touchstart', handleMouseDown);
      canvas.removeEventListener('touchmove', handleMouseMove);
      canvas.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <div style={{cursor:'pointer'}}>
      <canvas ref={canvasRef} />
    </div>
  );
};

export default ScratchCard;
