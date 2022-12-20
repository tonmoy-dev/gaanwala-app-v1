import create from "zustand";
// import { mountStoreDevtool } from "simple-zustand-devtools";

const useCheckoutStore = create((set) => ({
  item: {},
  setItem: (payload) => set((state) => ({ item: payload })),
}));

export default useCheckoutStore;

// if (process.env.NODE_ENV === "development") {
//   mountStoreDevtool("Store", useDashboardStore);
// }
