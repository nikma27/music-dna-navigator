import type { GraphData } from '../types';

/** Mock graph data: 1 center artist + 5 similar artists. Prepared for ArtistModal in Step 3. */
export const MOCK_GRAPH_DATA: GraphData = {
  nodes: [
    {
      id: 'center',
      name: 'Daft Punk',
      genres: ['Electronic', 'French House'],
      isCenter: true,
      val: 14,
    },
    {
      id: 's1',
      name: 'Justice',
      genres: ['Electronic', 'French House'],
      isCenter: false,
      val: 8,
    },
    {
      id: 's2',
      name: 'The Chemical Brothers',
      genres: ['Electronic', 'Big Beat'],
      isCenter: false,
      val: 8,
    },
    {
      id: 's3',
      name: 'Kraftwerk',
      genres: ['Electronic', 'Krautrock'],
      isCenter: false,
      val: 7,
    },
    {
      id: 's4',
      name: 'LCD Soundsystem',
      genres: ['Dance-Punk', 'Electronic'],
      isCenter: false,
      val: 7,
    },
    {
      id: 's5',
      name: 'Disclosure',
      genres: ['UK Garage', 'House'],
      isCenter: false,
      val: 6,
    },
  ],
  links: [
    { source: 'center', target: 's1', value: 1 },
    { source: 'center', target: 's2', value: 1 },
    { source: 'center', target: 's3', value: 1 },
    { source: 'center', target: 's4', value: 1 },
    { source: 'center', target: 's5', value: 1 },
  ],
};
