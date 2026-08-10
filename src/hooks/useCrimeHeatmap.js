import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const AI_API_BASE = 'https://crime-ai-api-fjf1.onrender.com/api';

// export function useHeatmapPoints() {
//   return useQuery({
//     queryKey: ['ai-heatmap'],
//     queryFn: async () => {
//       const response = await axios.get(`${AI_API_BASE}/heatmap`);
//       return response.data.points || [];
//     },
//     retry: 1,
//   });
// }

// export function useHotspots() {
//   return useQuery({
//     queryKey: ['ai-hotspots'],
//     queryFn: async () => {
//       const response = await axios.get(`${AI_API_BASE}/hotspots`);
//       return response.data.features || [];
//     },
//     retry: 1,
//   });
// }

export function useHeatmapPoints() {
  return useQuery({
    queryKey: ["ai-heatmap"],
    queryFn: async () => {
      const response = await axios.get(`${AI_API_BASE}/heatmap`);

      console.log("Heatmap API response:", response.data);

      return response.data.points || [];
    },
  });
}

export function useHotspots() {
  return useQuery({
    queryKey: ["ai-hotspots"],
    queryFn: async () => {
      const response = await axios.get(`${AI_API_BASE}/hotspots`);

      console.log("Hotspots API response:", response.data);

      return response.data.features || [];
    },
  });
}