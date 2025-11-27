import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

interface Node extends d3.SimulationNodeDatum {
  r: number;
  x?: number;
  y?: number;
}

interface Link extends d3.SimulationLinkDatum<Node> {
  value: number;
  source: string | number | Node;
  target: string | number | Node;
}

interface Packet {
  link: Link;
  t: number; // 0 to 1 progress
  speed: number;
}

interface NetworkBackgroundProps {
    theme: string;
}

const NetworkBackground: React.FC<NetworkBackgroundProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const numNodes = 50;
    const nodes: Node[] = Array.from({ length: numNodes }, () => ({
      r: Math.random() * 2 + 1,
      x: Math.random() * width,
      y: Math.random() * height,
    }));

    // Create random links
    const links: Link[] = [];
    for (let i = 0; i < numNodes; i++) {
        for (let j = i + 1; j < numNodes; j++) {
            if (Math.random() < 0.15) { // Increased density slightly
                links.push({ source: i, target: j, value: Math.random() });
            }
        }
    }

    // Data packets travelling along links
    const packets: Packet[] = [];
    const createPacket = () => {
        if (links.length > 0) {
            const randomLink = links[Math.floor(Math.random() * links.length)];
            packets.push({
                link: randomLink,
                t: 0,
                speed: 0.01 + Math.random() * 0.02
            });
        }
    };

    // Create a new packet periodically
    const packetInterval = setInterval(createPacket, 200);

    const simulation = d3.forceSimulation<Node>(nodes)
      .force("charge", d3.forceManyBody().strength(-30))
      .force("link", d3.forceLink<Node, Link>(links).distance(150))
      .force("center", d3.forceCenter(width / 2, height / 2));

    const draw = () => {
      context.clearRect(0, 0, width, height);

      // Theme-based colors
      const isDark = theme === 'dark';
      const linkColor = isDark ? "rgba(6, 182, 212, 0.1)" : "rgba(6, 182, 212, 0.2)"; // Cyan faint
      const nodeColor = isDark ? "rgba(139, 92, 246, 0.5)" : "rgba(124, 58, 237, 0.4)"; // Violet
      const packetColor = isDark ? "rgba(56, 189, 248, 0.8)" : "rgba(14, 165, 233, 0.9)"; // Bright Cyan

      // Draw Links
      context.beginPath();
      links.forEach(link => {
        const source = link.source as Node;
        const target = link.target as Node;
        if (source.x !== undefined && source.y !== undefined && target.x !== undefined && target.y !== undefined) {
          context.moveTo(source.x, source.y);
          context.lineTo(target.x, target.y);
        }
      });
      context.strokeStyle = linkColor;
      context.lineWidth = 1;
      context.stroke();

      // Draw Packets (Data Flow)
      packets.forEach((packet, index) => {
          packet.t += packet.speed;
          if (packet.t >= 1) {
              packets.splice(index, 1);
              return;
          }

          const source = packet.link.source as Node;
          const target = packet.link.target as Node;
          
          if (source.x !== undefined && source.y !== undefined && target.x !== undefined && target.y !== undefined) {
              const x = source.x + (target.x - source.x) * packet.t;
              const y = source.y + (target.y - source.y) * packet.t;

              context.beginPath();
              context.arc(x, y, 2, 0, 2 * Math.PI);
              context.fillStyle = packetColor;
              context.fill();
          }
      });

      // Draw Nodes
      nodes.forEach(node => {
        if (node.x !== undefined && node.y !== undefined) {
          context.beginPath();
          context.arc(node.x, node.y, node.r, 0, 2 * Math.PI);
          context.fillStyle = nodeColor;
          context.fill();
        }
      });
    };

    simulation.on("tick", draw);

    const handleResize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        simulation.force("center", d3.forceCenter(width / 2, height / 2));
        simulation.alpha(1).restart();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(packetInterval);
      simulation.stop();
      window.removeEventListener('resize', handleResize);
    };
  }, [theme]); // Re-run when theme changes

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
    />
  );
};

export default NetworkBackground;