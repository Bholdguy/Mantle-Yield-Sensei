/**
 * Sparkline — animated SVG price chart.
 *
 * Accepts an array of numeric price samples and renders them as a smooth
 * cubic bezier line with a gradient area fill. The line draws itself via
 * SVG pathLength animation on mount, and a glowing dot tracks the latest
 * data point. A clipPath rect expanding from left creates the "drawing in"
 * reveal for the fill area.
 */
import { useMemo } from "react";
import { motion } from "framer-motion";

interface SparklineProps {
  data: number[];
  color?: string;
  height?: number;
}

function buildPath(data: number[], width: number, height: number): string {
  if (data.length < 2) return "";
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pad = height * 0.1;

  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = pad + ((max - val) / range) * (height - pad * 2);
    return [x, y] as [number, number];
  });

  // Smooth catmull-rom cubic bezier path
  let d = `M ${points[0][0]},${points[0][1]}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const cp1x = prev[0] + (curr[0] - prev[0]) * 0.4;
    const cp1y = prev[1];
    const cp2x = curr[0] - (curr[0] - prev[0]) * 0.4;
    const cp2y = curr[1];
    d += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${curr[0]},${curr[1]}`;
  }
  return d;
}

function buildAreaPath(linePath: string, data: number[], width: number, height: number): string {
  if (!linePath) return "";
  const firstX = 0;
  const lastX = width;
  return `${linePath} L ${lastX},${height} L ${firstX},${height} Z`;
}

export function Sparkline({ data, color = "#00ff88", height = 48 }: SparklineProps) {
  const width = 400;

  const linePath = useMemo(() => buildPath(data, width, height), [data, height]);
  const areaPath = useMemo(() => buildAreaPath(linePath, data, width, height), [linePath, data, height]);

  const gradientId = `sparkGrad-${color.replace("#", "")}`;
  const clipId = `sparkClip-${color.replace("#", "")}`;

  return (
    <div style={{ height, width: "100%", overflow: "hidden" }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        width="100%"
        height="100%"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.18} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
          <clipPath id={clipId}>
            <motion.rect
              x={0}
              y={0}
              width={width}
              height={height}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              style={{ transformOrigin: "left center" }}
            />
          </clipPath>
        </defs>

        {/* Area fill — clipped by the expanding rect */}
        <g clipPath={`url(#${clipId})`}>
          <motion.path
            d={areaPath}
            fill={`url(#${gradientId})`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          />
        </g>

        {/* Line — drawn via pathLength */}
        <motion.path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            pathLength: { duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 },
            opacity: { duration: 0.1, delay: 0.2 },
          }}
          style={{ filter: `drop-shadow(0 0 4px ${color}55)` }}
        />

        {/* Trailing glow dot at the end of the line */}
        {data.length > 1 && (() => {
          const min = Math.min(...data);
          const max = Math.max(...data);
          const range = max - min || 1;
          const pad = height * 0.1;
          const lastVal = data[data.length - 1];
          const dotY = pad + ((max - lastVal) / range) * (height - pad * 2);
          return (
            <motion.circle
              cx={width}
              cy={dotY}
              r={3}
              fill={color}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.7, duration: 0.3, type: "spring", stiffness: 300 }}
              style={{ filter: `drop-shadow(0 0 6px ${color})` }}
            />
          );
        })()}
      </svg>
    </div>
  );
}
