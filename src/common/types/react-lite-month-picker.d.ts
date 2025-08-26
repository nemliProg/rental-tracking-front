// src/types/react-lite-month-picker.d.ts
declare module "react-lite-month-picker" {
  import { ReactNode, Dispatch, SetStateAction } from "react";

  export interface MonthData {
    month: number; // 0-11 (0=January)
    year: number;
  }

  // MonthPicker Props
  export interface MonthPickerProps {
    selected: MonthData;
    onChange: (monthData: MonthData) => void;
    setIsOpen: Dispatch<SetStateAction<boolean>>;

    // Customization props
    bgColorMonthActive?: string;
    bgColorMonthHover?: string;
    borderRadiusMonth?: string;
    bgColorPicker?: string;
    textColor?: string;
    size?: "small" | "large";
    lang?: string;
  }

  // MonthInput Props
  export interface MonthInputProps {
    selected: MonthData;
    setShowMonthPicker: Dispatch<SetStateAction<boolean>>;
    showMonthPicker: boolean;

    // Customization props
    bgColor?: string;
    bgColorHover?: string;
    textColor?: string;
    size?: "small" | "large";
    lang?: string;
  }

  export const MonthPicker: (props: MonthPickerProps) => JSX.Element;
  export const MonthInput: (props: MonthInputProps) => JSX.Element;
}
