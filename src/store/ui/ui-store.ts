
import { create } from 'zustand'

interface State {
  isSideMenuOpen: boolean;

  openSideMenu: () => void;
  closeSideMenu: () => void;

}

/* creamos el stado en zustand y lo mandamos al side bar*/
 export const useUIStore = create<State>()((set) => ({
isSideMenuOpen: false,

openSideMenu: () => set({ isSideMenuOpen: true} ),
closeSideMenu: () => set({ isSideMenuOpen: false} ),

}));
