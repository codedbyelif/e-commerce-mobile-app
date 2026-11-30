import { createContext, ReactNode, useContext, useState } from 'react';

import { SideMenu } from '@/components/side-menu';

interface MenuContextType {
  openMenu: () => void;
}

const MenuContext = createContext<MenuContextType | null>(null);

/** Hosts the hamburger side menu above every screen, including the tab bar. */
export function MenuProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <MenuContext.Provider value={{ openMenu: () => setOpen(true) }}>
      {children}
      {open ? <SideMenu onClose={() => setOpen(false)} /> : null}
    </MenuContext.Provider>
  );
}

export function useMenu() {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error('useMenu must be used within MenuProvider');
  return ctx;
}
