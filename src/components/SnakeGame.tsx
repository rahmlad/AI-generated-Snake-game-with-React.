import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

const GRID_SIZE = 20;
const INITIAL_SPEED = 220; // Slower initial speed
const SPEED_INCREMENT = 2;

export const SnakeGame: React.FC<SnakeGameProps> = ({ onScoreChange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const [isPaused, setIsPaused] = useState(true);
  const [trail, setTrail] = useState<Point[]>([]); // Track tail history for the trail effect

  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateTimeRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setTrail([]);
    setFood({ x: 15, y: 15 });
    setDirection({ x: 0, y: -1 });
    setIsGameOver(false);
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setIsPaused(false);
    onScoreChange(0);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Update trail history (keep last 5 positions of the tail)
      const lastPos = prevSnake[prevSnake.length - 1];
      setTrail(prevTrail => [lastPos, ...prevTrail].slice(0, 8));

      // Check collision with food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => {
          const newScore = s + 10;
          onScoreChange(newScore);
          return newScore;
        });
        setFood(generateFood(newSnake));
        setSpeed((prev) => Math.max(prev - SPEED_INCREMENT, 80));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood, onScoreChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent scrolling with arrow keys and spacebar
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused((p) => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const animate = (time: number) => {
      if (time - lastUpdateTimeRef.current > speed) {
        moveSnake();
        lastUpdateTimeRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(animate);
    };

    gameLoopRef.current = requestAnimationFrame(animate);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake, speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#050505'; // bg-dark
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines (jarring contrast)
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.1)'; 
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw trail (ghost effect)
    trail.forEach((segment, index) => {
      const ratio = 1 - (index / trail.length);
      ctx.fillStyle = `rgba(255, 0, 255, ${0.2 * ratio})`; // Fading magenta
      ctx.shadowBlur = 15 * ratio;
      ctx.shadowColor = '#ff00ff';
      
      const padding = 4 + (index * 1.5);
      const x = segment.x * cellSize + padding;
      const y = segment.y * cellSize + padding;
      const size = Math.max(cellSize - (padding * 2), 2);
      
      ctx.beginPath();
      ctx.rect(x, y, size, size); // Raw squares
      ctx.fill();
    });

    // Draw snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      const ratio = 1 - (index / snake.length);
      
      ctx.fillStyle = isHead ? '#00ffff' : `rgba(255, 0, 255, ${0.5 + 0.5 * ratio})`; 
      ctx.shadowBlur = isHead ? 25 : 10 * ratio;
      ctx.shadowColor = isHead ? '#00ffff' : '#ff00ff';
      
      const padding = isHead ? 1 : 2;
      const x = segment.x * cellSize + padding;
      const y = segment.y * cellSize + padding;
      const size = Math.max(cellSize - (padding * 2), 4);
      
      ctx.beginPath();
      ctx.rect(x, y, size, size); // Raw squares
      ctx.fill();
    });

    // Draw food
    ctx.fillStyle = '#ff00ff'; 
    ctx.shadowBlur = 30;
    ctx.shadowColor = '#ff00ff';
    ctx.beginPath();
    ctx.rect(
      food.x * cellSize + 4,
      food.y * cellSize + 4,
      cellSize - 8,
      cellSize - 8
    );
    ctx.fill();

    // Reset shadow for other drawings
    ctx.shadowBlur = 0;

    if (isGameOver) {
      ctx.fillStyle = 'rgba(255, 0, 255, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#00ffff';
      ctx.font = '24px "Press Start 2P"';
      ctx.textAlign = 'center';
      ctx.fillText('CORE_FAILURE', canvas.width / 2, canvas.height / 2 - 20);
      ctx.font = '18px "VT323"';
      ctx.fillText(`DATA_LOST: ${score}`, canvas.width / 2, canvas.height / 2 + 20);
      ctx.fillText('REBOOT_REQUIRED', canvas.width / 2, canvas.height / 2 + 50);
    } else if (isPaused) {
      ctx.fillStyle = 'rgba(0, 255, 255, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#ff00ff';
      ctx.font = '20px "Press Start 2P"';
      ctx.textAlign = 'center';
      ctx.fillText('SYS_HALT', canvas.width / 2, canvas.height / 2);
      ctx.font = '16px "VT323"';
      ctx.fillText('WAITING_FOR_SIGNAL...', canvas.width / 2, canvas.height / 2 + 40);
    }
  }, [snake, food, isGameOver, isPaused, score]);

  return (
    <div className="relative flex flex-col items-center gap-4">
      <div className="relative p-1 rounded-xl bg-gradient-to-br from-cyan-500 via-magenta-500 to-lime-500 shadow-[0_0_30px_rgba(34,211,238,0.2)]">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="rounded-lg bg-slate-950 block"
        />
      </div>
      
      <div className="flex gap-6 mt-4">
        <button
          onClick={() => setIsPaused(!isPaused)}
          disabled={isGameOver}
          className={`p-4 rounded-full bg-slate-900 border-2 transition-all shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:shadow-[0_0_25px_rgba(34,211,238,0.6)] active:scale-90 ${
            isPaused ? 'border-lime-500 text-lime-400' : 'border-cyan-500 text-cyan-400'
          }`}
          title={isPaused ? 'Resume' : 'Pause'}
        >
          {isPaused ? <Play size={32} fill="currentColor" /> : <Pause size={32} fill="currentColor" />}
        </button>
        <button
          onClick={resetGame}
          className="p-4 rounded-full bg-slate-900 border-2 border-rose-500 text-rose-400 transition-all shadow-[0_0_15px_rgba(244,63,94,0.3)] hover:shadow-[0_0_25px_rgba(244,63,94,0.6)] active:scale-90"
          title="Reset Game"
        >
          <RotateCcw size={32} />
        </button>
      </div>
    </div>
  );
};
