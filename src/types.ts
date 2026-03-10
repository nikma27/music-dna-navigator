export interface Artist {
  id: string;
  name: string;
  imageUrl?: string;
  genres?: string[];
  isCenter?: boolean;
}

export interface GraphNode extends Artist {
  val?: number;
  x?: number;
  y?: number;
}

export interface GraphLink {
  source: string | GraphNode;
  target: string | GraphNode;
  value?: number;
}

export interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}
