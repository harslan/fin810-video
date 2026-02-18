// src/scenes/Scene2_CognitiveDebt.tsx
// The Stakes: Cognitive Debt (frames 450–900, 15 seconds)
// MIT study visualization with neural network animation

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';
import { theme } from '../styles/theme';
import { ibmPlex, crimson, playfair } from '../utils/fonts';
import { fadeIn, slideUp, slideFromLeft, fadeOut } from '../utils/animations';

// Generate deterministic pseudo-random positions for nodes
const generateNodes = (count: number, xOffset: number, width: number, height: number) => {
  const nodes: { x: number; y: number }[] = [];
  const cols = 4;
  const rows = Math.ceil(count / cols);
  const cellWidth = width / cols;
  const cellHeight = height / rows;

  for (let i = 0; i < count; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    // Add some deterministic variation using the index
    const offsetX = ((i * 37) % 30) - 15;
    const offsetY = ((i * 53) % 30) - 15;
    nodes.push({
      x: xOffset + col * cellWidth + cellWidth / 2 + offsetX,
      y: row * cellHeight + cellHeight / 2 + offsetY + 40,
    });
  }
  return nodes;
};

// Neural Network SVG Component
const NeuralNetwork: React.FC<{ frame: number }> = ({ frame }) => {
  const width = 1400;
  const height = 380;
  const nodeCount = 12;

  const leftNodes = generateNodes(nodeCount, 80, 500, height - 80);
  const rightNodes = generateNodes(nodeCount, 820, 500, height - 80);

  // Generate connections between nearby nodes
  const getConnections = (nodes: { x: number; y: number }[], maxDist: number) => {
    const connections: { from: number; to: number; dist: number }[] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
        if (dist < maxDist) {
          connections.push({ from: i, to: j, dist });
        }
      }
    }
    return connections;
  };

  const leftConnections = getConnections(leftNodes, 180);
  const rightConnections = getConnections(rightNodes, 180);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      {/* Center divider line */}
      <line
        x1={width / 2}
        y1={40}
        x2={width / 2}
        y2={height - 40}
        stroke={theme.border.subtle}
        strokeWidth={1}
        strokeDasharray="8,8"
        opacity={interpolate(frame, [0, 30], [0, 0.5], { extrapolateRight: 'clamp' })}
      />

      {/* LEFT SIDE - Human Thinking (bright, connected) */}
      {/* Connections */}
      {leftConnections.map((conn, i) => {
        const delay = i * 2;
        const progress = interpolate(frame - delay, [0, 45], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.cubic),
        });
        const opacity = progress * 0.7;
        const node1 = leftNodes[conn.from];
        const node2 = leftNodes[conn.to];

        return (
          <line
            key={`l-conn-${i}`}
            x1={node1.x}
            y1={node1.y}
            x2={node1.x + (node2.x - node1.x) * progress}
            y2={node1.y + (node2.y - node1.y) * progress}
            stroke={theme.accent.gold}
            strokeWidth={2}
            opacity={opacity}
          />
        );
      })}

      {/* Left nodes */}
      {leftNodes.map((node, i) => {
        const delay = i * 3;
        const scale = interpolate(frame - delay, [0, 20], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const pulse = Math.sin((frame + i * 10) * 0.1) * 0.2 + 0.8;

        return (
          <g key={`l-node-${i}`}>
            {/* Glow */}
            <circle
              cx={node.x}
              cy={node.y}
              r={20 * scale}
              fill={theme.accent.gold}
              opacity={0.15 * scale * pulse}
            />
            {/* Core */}
            <circle
              cx={node.x}
              cy={node.y}
              r={8 * scale}
              fill={theme.accent.gold}
              opacity={0.9 * scale}
            />
          </g>
        );
      })}

      {/* RIGHT SIDE - AI-Dependent Thinking (dim, sparse) */}
      {/* Connections - fewer and dimmer */}
      {rightConnections.slice(0, 6).map((conn, i) => {
        const delay = 60 + i * 5;
        const opacity = interpolate(frame - delay, [0, 30], [0, 0.15], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const node1 = rightNodes[conn.from];
        const node2 = rightNodes[conn.to];

        return (
          <line
            key={`r-conn-${i}`}
            x1={node1.x}
            y1={node1.y}
            x2={node2.x}
            y2={node2.y}
            stroke={theme.text.muted}
            strokeWidth={1}
            opacity={opacity}
          />
        );
      })}

      {/* Right nodes - smaller and dimmer */}
      {rightNodes.map((node, i) => {
        const delay = 50 + i * 4;
        const scale = interpolate(frame - delay, [0, 25], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        // Flickering effect for some nodes
        const flicker = i % 3 === 0 ? Math.sin((frame + i * 7) * 0.15) * 0.3 + 0.5 : 0.4;

        return (
          <circle
            key={`r-node-${i}`}
            cx={node.x}
            cy={node.y}
            r={5 * scale}
            fill={theme.text.muted}
            opacity={flicker * scale}
          />
        );
      })}

      {/* Labels */}
      <text
        x={330}
        y={height - 10}
        fill={theme.status.green}
        fontFamily={ibmPlex}
        fontSize={16}
        textAnchor="middle"
        opacity={fadeIn(frame, 80)}
      >
        Human Thinking
      </text>
      <text
        x={1070}
        y={height - 10}
        fill={theme.status.red}
        fontFamily={ibmPlex}
        fontSize={16}
        textAnchor="middle"
        opacity={fadeIn(frame, 80)}
      >
        AI-Dependent Thinking
      </text>
    </svg>
  );
};

export const Scene2_CognitiveDebt: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Scene fade out
  const sceneFadeOut = fadeOut(frame, durationInFrames, 20);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg.deep,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: 60,
        opacity: sceneFadeOut,
      }}
    >
      {/* Neural network visualization */}
      <div
        style={{
          marginBottom: 20,
          opacity: fadeIn(frame, 0, 30),
        }}
      >
        <NeuralNetwork frame={frame} />
      </div>

      {/* Study source label */}
      {frame >= 100 && (
        <div
          style={{
            textAlign: 'center',
            marginBottom: 16,
            ...slideUp(frame, 100),
          }}
        >
          <div
            style={{
              fontFamily: ibmPlex,
              fontSize: 18,
              color: theme.accent.gold,
              letterSpacing: 2,
            }}
          >
            MIT MEDIA LAB · JUNE 2025
          </div>
        </div>
      )}

      {/* Study details */}
      {frame >= 130 && (
        <div
          style={{
            textAlign: 'center',
            marginBottom: 24,
            ...slideUp(frame, 130),
          }}
        >
          <div
            style={{
              fontFamily: crimson,
              fontSize: 26,
              color: theme.text.secondary,
            }}
          >
            54 participants. EEG headsets. Three groups.
          </div>
        </div>
      )}

      {/* Key finding */}
      {frame >= 180 && (
        <div
          style={{
            textAlign: 'center',
            marginBottom: 40,
            ...slideUp(frame, 180),
          }}
        >
          <div
            style={{
              fontFamily: playfair,
              fontSize: 32,
              color: theme.text.primary,
              fontWeight: 600,
            }}
          >
            AI users showed the{' '}
            <span style={{ color: theme.status.red }}>weakest</span> neural
            connectivity.
          </div>
        </div>
      )}

      {/* Quote with gold border */}
      {frame >= 260 && (
        <div
          style={{
            marginTop: 20,
            paddingLeft: 32,
            borderLeft: `4px solid ${theme.accent.gold}`,
            maxWidth: 1000,
            ...slideFromLeft(frame, 260),
          }}
        >
          <div
            style={{
              fontFamily: crimson,
              fontSize: 30,
              fontStyle: 'italic',
              color: theme.text.primary,
              marginBottom: 20,
              lineHeight: 1.5,
            }}
          >
            "There is no cognitive credit card.
            <br />
            You cannot pay this debt off."
          </div>
          <div
            style={{
              fontFamily: ibmPlex,
              fontSize: 16,
              color: theme.text.muted,
            }}
          >
            — Dr. Nataliya Kosmyna, MIT
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
