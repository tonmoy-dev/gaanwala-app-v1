import create from "zustand";
import { persist } from "zustand/middleware";
import { mountStoreDevtool } from "simple-zustand-devtools";

export const useStore = create((set) => ({
  // purchase modal
  centredModal: false,
  setCentredModal: () =>
    set((state) => ({
      centredModal: state.centredModal === true ? false : true,
    })),
  showItem: {},
  setShowItem: (payload) => set((state) => ({ showItem: payload })),
  // Song Remove modal
  songId: "",
  setSongId: (payload) => set((state) => ({ songId: payload })),
  staticModal: false,
  setStaticModal: () =>
    set((state) => ({
      staticModal: state.staticModal === true ? false : true,
    })),
  // home page contents
  isDataLoading: true,
  setIsDataLoading: (payload) => set((state) => ({ isDataLoading: payload })),
}));

export const usePersistStore = create(
  persist(
    (set) => ({
      // user
      mail: "",
      setMail: (payload) => set((state) => ({ mail: payload })),
      // checkout
      checkoutItem: {},
      setCheckoutItem: (payload) => set((state) => ({ checkoutItem: payload })),
      // callback
      pathName: "",
      setPathName: (payload) => set((state) => ({ pathName: payload })),
      // paymentInfo
      paymentInfo: {},
      setPaymentInfo: (payload) => set((state) => ({ paymentInfo: payload })),
      // gift modal
      isOpenModal: true,
      setIsOpenModal: (payload) => set((state) => ({ isOpenModal: payload })),
      // playing item
      playingItem: {},
      setPlayingItem: (payload) => set((state) => ({ playingItem: payload })),
      isPlaying: false,
      setIsPlaying: () =>
        set((state) => ({
          isPlaying: !state.isPlaying,
        })),
    }),
    { name: "store", getStorage: () => sessionStorage }
  )
);

if (process.env.NODE_ENV === "development") {
  mountStoreDevtool("Store", usePersistStore);
  // mountStoreDevtool('Store1', useStore1);
  // mountStoreDevtool('Store2', useStore2);
}
