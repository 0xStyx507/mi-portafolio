"use client";

import type { ReactElement } from "react";
import { Palette } from "lucide-react";
import { useAppearance } from "../AppearanceProvider";
import { APPEARANCE_OPTIONS } from "../appearance";
import SelectionMenu from "./SelectionMenu";

export default function PaletteToggle(): ReactElement {
  const { appearance, selectAppearance } = useAppearance();

  return (
    <SelectionMenu
      value={appearance}
      options={[...APPEARANCE_OPTIONS]}
      onChange={selectAppearance}
      ariaLabel="Seleccionar apariencia"
      label="Apariencia"
      icon={Palette}
      labelClassName="hidden md:inline"
      triggerClassName="h-9 max-w-[10rem] px-2.5 text-[9px] sm:max-w-[11rem] sm:px-3 2xl:max-w-[13rem]"
      menuClassName="left-auto w-[min(16rem,calc(100vw-2rem))]"
    />
  );
}
