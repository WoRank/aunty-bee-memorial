import { createContext, useContext } from "react";

type MenuContextValue = {
  openMenu: () => void;
};

export const MenuContext = createContext<MenuContextValue>({
  openMenu: () => {
    console.warn("MenuContext not provided — AppBar menu button will do nothing");
  },
});

export function useMenu() {
  return useContext(MenuContext);
}
