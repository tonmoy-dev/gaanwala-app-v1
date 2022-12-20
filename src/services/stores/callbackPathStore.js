import create from "zustand";
// import { mountStoreDevtool } from "simple-zustand-devtools";

const useCallbackPathStore = create((set) => ({
  pathName: "",
  setPathName: (payload) => set((state) => ({ pathName: payload })),
}));

export default useCallbackPathStore;

// if (process.env.NODE_ENV === "development") {
//   mountStoreDevtool("Store", useDashboardStore);
// }
