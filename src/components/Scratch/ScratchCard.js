import React,{useRef, useEffect, useState} from 'react';
import { usePersistStore } from "../../services/store";

const ScratchCard = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Draw a black rectangle over the canvas
    ctx.fillStyle = '#00d4ff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add event listeners for mouse and touch events
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('touchmove', handleTouchMove);

    // Clean up the event listeners when the component unmounts
    return () => {
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  const handleMouseMove = (event) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Get the mouse position
    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Clear a small circle around the mouse position
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, 2 * Math.PI);
    ctx.fill();
  };

  const handleTouchMove = (event) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Get the touch position
    const rect = canvas.getBoundingClientRect();
    const x = event.touches[0].clientX - rect.left;
    const y = event.touches[0].clientY - rect.top;

    // Clear a small circle around the touch position
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, 2 * Math.PI);
    ctx.fill();
  };

  return <canvas ref={canvasRef} width={500} height={300} style={{cursor: 'pointer'}}/>;
};


export default ScratchCard;
