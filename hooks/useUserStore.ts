
import { useStore } from '../contexts/StoreContext';

// Re-exporting useStore or providing a similar hook if needed.
// This prevents build errors if this file is imported somewhere unexpectedly.
export const useUserStore = useStore;
export default useUserStore;
