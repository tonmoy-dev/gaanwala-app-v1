import create from 'zustand'

const useDashboardStore = create(set => ({
  centredModal : false,
  songId : '',
  setCentredModal: () => set(state => ({centredModal: !state.centredModal}) ),
  setSongId : (payload) => set(state => ({songId: payload })),

}))

export default useDashboardStore;
