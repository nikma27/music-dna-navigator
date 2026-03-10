export interface Artist {
  id: string;
  name: string;
  imageUrl?: string;
  genres?: string[];
  isCenter?: boolean;
}

/** Extended artist detail for the bottom sheet modal. */
export interface ArtistDetail extends Artist {
  country?: string;
  aliases?: string[];
  microgenres?: string[];
  labels?: string[];
  soundCloudUrl?: string;
  tracks?: Track[];
}

export interface Track {
  id: string;
  title: string;
  duration?: string;
  isPlaying?: boolean;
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
