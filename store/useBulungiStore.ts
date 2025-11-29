import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";


export interface Guardian {
  id: string;
  name: string; // e.g., 'Nile Weaver'
  image: string; // Path to PNG/URI
  animation: 'tug' | 'wave' | 'call' | 'fold'; // Enum-like for safety
  wasteType: string[]; // e.g., ['plastic', 'bags']
}

export interface Scan {
  id: string; // Unique ID (e.g., UUID or timestamp-based)
  timestamp: Date; // When the scan happened
  location: {
    latitude: number;
    longitude: number;
  } | null; // Geo coords; null if not available
  guardianId: string; // Links to awakened guardian
  reported: boolean; // Whether issue was reported to KCCA
  wasteType: string; // e.g., 'plastic' from classification
  // Optional: photoUri?: string; notes?: string;
}

// Store state interface (data only)
interface BulungiState {
  guardians: Guardian[];
  scans: Scan[];
  rewards: number; // UGX earnings
}

// Store actions interface (methods only)
interface BulungiActions {
  addScan: (scan: Scan) => Promise<void>;
  loadScans: () => Promise<void>;
  // Add more actions as needed, e.g., addGuardian: (guardian: Guardian) => void;
}

// Full store type (state + actions)
type BulungiStore = BulungiState & BulungiActions;

// Create the store with full type safety
export const useBulungiStore = create<BulungiStore>((set, get) => ({
  // Initial state with typed defaults
  guardians: [],
  scans: [],
  rewards: 0,

  // Typed async action: addScan
  addScan: async (scan: Scan) => {
    try {
      const currentScans = get().scans;
      const updatedScans: Scan[] = [...currentScans, scan];
      set({ scans: updatedScans });
      await AsyncStorage.setItem("scans", JSON.stringify(updatedScans));
    } catch (error) {
      console.error("Failed to add scan:", error); // Basic error handling
      // Optional: Throw or dispatch error state if needed
    }
  },

  // Typed async action: loadScans
  loadScans: async () => {
    try {
      const data = await AsyncStorage.getItem("scans");
      if (data) {
        const parsedScans: Scan[] = JSON.parse(data);
        // Validate parsed data shape (basic runtime check for MVP)
        const validScans = parsedScans.filter(scan => 
          scan.id && scan.timestamp && (scan.location !== undefined)
        );
        set({ scans: validScans });
      }
    } catch (error) {
      console.error("Failed to load scans:", error);
      set({ scans: [] }); // Reset to empty on error
    }
  },
}));
