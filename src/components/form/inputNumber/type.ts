import { InputHTMLAttributes, ReactNode } from "react";

export type Input = {
  label: ReactNode;
  error?: string;
} & InputHTMLAttributes<HTMLInputElement>;
