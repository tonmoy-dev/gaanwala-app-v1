import create from "zustand";
// import { mountStoreDevtool } from "simple-zustand-devtools";

const useDashboardStore = create((set) => ({
  staticModal: false,
  songId: "",
  setStaticModal: () =>
    set((state) => ({
      staticModal: state.staticModal === true ? false : true,
    })),
  setSongId: (payload) => set((state) => ({ songId: payload })),
}));

export default useDashboardStore;

// if (process.env.NODE_ENV === "development") {
//   mountStoreDevtool("Store", useDashboardStore);
// }

// !state.staticModal = true
