import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import type { GraphData, GraphNode, Artist } from '../types';
import { MOCK_GRAPH_DATA } from '../data/mockArtists';

interface ResolvedGraphData {
  nodes: GraphNode[];
  links: { source: GraphNode; target: GraphNode; value?: number }[];
}

const BG = '#0a0a0f';
const NODE_COLOR = 'rgba(139, 135, 153, 0.9)';
const NODE_COLOR_CENTER = '#7c5cff';
const NODE_GLOW_CENTER = 'rgba(124, 92, 255, 0.5)';
const LINK_COLOR = 'rgba(139, 135, 153, 0.25)';
const LABEL_COLOR = '#e8e6ed';

export interface GraphMapProps {
  onNodeClick?: (artist: Artist) => void;
  onBackgroundClick?: () => void;
}

/** Resolves node id to node object for link source/target. */
function resolveGraphData(data: GraphData): ResolvedGraphData {
  const nodeMap = new Map(data.nodes.map((n) => [n.id, n]));
  return {
    nodes: [...data.nodes],
    links: data.links.map((link) => {
      const src = typeof link.source === 'string' ? nodeMap.get(link.source) : link.source;
      const tgt = typeof link.target === 'string' ? nodeMap.get(link.target) : link.target;
      if (!src || !tgt) throw new Error('Invalid link');
      return { source: src, target: tgt, value: link.value };
    }),
  };
}

export function GraphMap({ onNodeClick, onBackgroundClick }: GraphMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 300, height: 300 });
  const graphData = useMemo(() => resolveGraphData(MOCK_GRAPH_DATA), []);

  const updateDimensions = useCallback(() => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setDimensions({ width: Math.max(200, rect.width), height: Math.max(200, rect.height) });
  }, []);

  useEffect(() => {
    updateDimensions();
    const ro = new ResizeObserver(updateDimensions);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [updateDimensions]);

  const handleNodeClick = useCallback(
    (node: GraphNode) => {
      onNodeClick?.(node);
    },
    [onNodeClick]
  );

  const nodeCanvasObject = useCallback((node: GraphNode, ctx: CanvasRenderingContext2D, globalScale: number) => {
    const isCenter = (node as GraphNode & { isCenter?: boolean }).isCenter;
    const label = node.name;
    const fontSize = 11 / globalScale;
    ctx.font = `${fontSize}px DM Sans, system-ui, sans-serif`;

    const labelWidth = ctx.measureText(label).width;
    const labelHeight = fontSize * 1.2;
    const padding = 4;
    const radius = Math.max(6, (labelWidth + padding * 2) / 2);

    const x = node.x ?? 0;
    const y = node.y ?? 0;

    if (isCenter) {
      ctx.save();
      ctx.shadowColor = NODE_GLOW_CENTER;
      ctx.shadowBlur = 20;
      ctx.beginPath();
      ctx.arc(x, y, radius + 2, 0, 2 * Math.PI);
      ctx.fillStyle = NODE_COLOR_CENTER;
      ctx.fill();
      ctx.restore();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = NODE_COLOR;
      ctx.fill();
    }

    ctx.fillStyle = LABEL_COLOR;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x, y + radius + labelHeight / 2 + 2);
  }, []);

  const linkCanvasObject = useCallback((link: { source: GraphNode; target: GraphNode }, ctx: CanvasRenderingContext2D) => {
    const src = link.source;
    const tgt = link.target;
    if (!src || !tgt || typeof src === 'string' || typeof tgt === 'string') return;
    const x1 = (src as GraphNode).x ?? 0;
    const y1 = (src as GraphNode).y ?? 0;
    const x2 = (tgt as GraphNode).x ?? 0;
    const y2 = (tgt as GraphNode).y ?? 0;

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = LINK_COLOR;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }, []);

  return (
    <div
      ref={containerRef}
      className="graphmap-container"
      style={{ width: '100%', height: '100%' }}
      role="img"
      aria-label="Artist connection graph"
    >
      <ForceGraph2D
        graphData={graphData as never}
        width={dimensions.width}
        height={dimensions.height}
        backgroundColor={BG}
        nodeId="id"
        linkSource="source"
        linkTarget="target"
        nodeCanvasObject={nodeCanvasObject}
        nodeCanvasObjectMode="replace"
        linkCanvasObject={linkCanvasObject}
        linkCanvasObjectMode="replace"
        nodeLabel={(n) => (n as GraphNode).name}
        onNodeClick={handleNodeClick}
        onBackgroundClick={onBackgroundClick}
        d3AlphaDecay={0.02}
        d3VelocityDecay={0.3}
        cooldownTicks={100}
        minZoom={0.3}
        maxZoom={3}
        enableNodeDrag
        enableZoomInteraction
        enablePanInteraction
      />
    </div>
  );
}
