import React, { useCallback } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  type Node,
  type Edge,
  useNodesState,
  useEdgesState,
  addEdge,
} from "reactflow";
import "reactflow/dist/style.css";

type Stop = {
  id: string;
  label: string;
  position: { x: number; y: number };
  route: string;
};

export const MetroDiagram: React.FC = () => {
  // Generate stops for two routes
  const stopsRoute1: Stop[] = Array.from({ length: 10 }, (_, i) => ({
    id: `r1-${i + 1}`,
    label: `R1 Stop ${i + 1}`,
    position: { x: 100, y: i * 100 },
    route: "R1",
  }));

  const stopsRoute2: Stop[] = Array.from({ length: 15 }, (_, i) => ({
    id: `r2-${i + 1}`,
    label: `R2 Stop ${i + 1}`,
    position: { x: 400, y: i * 100 },
    route: "R2",
  }));

  // Define merge point (R1 stop 7 = R2 stop 5)
  const mergeNode: Stop = {
    id: "merge",
    label: "Merge Stop",
    position: { x: 250, y: 600 }, // same Y coordinate (7th of R1 = 5th of R2)
    route: "Merge",
  };

  // Override merged stops in both routes
  stopsRoute1[6] = mergeNode;
  stopsRoute2[4] = mergeNode;

  // Create nodes
  const nodes: Node[] = [...stopsRoute1, ...stopsRoute2].map((stop) => ({
    id: stop.id,
    data: { label: stop.label },
    position: stop.position,
    style: {
      background:
        stop.route === "R1"
          ? "#3182ce"
          : stop.route === "R2"
          ? "#e53e3e"
          : "#38a169",
      color: "white",
      padding: 10,
      borderRadius: "50%",
      width: 60,
      textAlign: "center",
    },
  }));

  // Create edges (connect each stop to the next)
  const edges: Edge[] = [
    ...stopsRoute1.slice(0, -1).map((s, i) => ({
      id: `e-r1-${i}`,
      source: s.id,
      target: stopsRoute1[i + 1].id,
      style: { stroke: "#3182ce", strokeWidth: 3 },
    })),
    ...stopsRoute2.slice(0, -1).map((s, i) => ({
      id: `e-r2-${i}`,
      source: s.id,
      target: stopsRoute2[i + 1].id,
      style: { stroke: "#e53e3e", strokeWidth: 3 },
    })),
  ];

  const [flowNodes, setNodes, onNodesChange] = useNodesState(nodes);
  const [flowEdges, setEdges, onEdgesChange] = useEdgesState(edges);

  const onConnect = useCallback(
    (params: any) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div style={{ width: "100%", height: "600px" }}>
      <ReactFlow
        nodes={flowNodes}
        edges={flowEdges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
        zoomOnScroll={false}
        zoomOnPinch={false}
        panOnDrag={false}
      >
        <Background />
        <Controls showZoom={false} showFitView={false} />
      </ReactFlow>
    </div>
  );
};
