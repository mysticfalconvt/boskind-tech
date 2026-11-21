"use client";
import { useLocalStorage } from "@mantine/hooks";
import React from "react";

interface ProvidersProps {
  children: React.ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  const [themeStorage] = useLocalStorage({
    key: "theme",
    defaultValue: "winter",
  });
  // set data-theme attribute on html element
  React.useEffect(() => {
    const root = window.document.documentElement;
    root.dataset.theme = themeStorage;
  }, [themeStorage]);

  return (
    <>
      {children}
    </>
  );
}
