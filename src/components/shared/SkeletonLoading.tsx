"use client";
import { useEffect, useState } from "react";
import LoadingPage from "./Loading";

interface SkeletonLoadingProps {
  children: React.ReactNode;
}
export default function SkeletonLoading({ children }: SkeletonLoadingProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) return <LoadingPage />;
  return <div>{children}</div>;
}
