import type { PropsWithChildren } from "react";
/*
export function LinkList(props: PropsWithChildren<{ title: string }>) {
  return <>List</>;
}
  */
 export function LinkList({
  title,
  children,
}: PropsWithChildren<{ title: string }>) {
  return (
    <div>
      <p className="text-sm text-gray-500 mb-2">{title}</p>
      {children}
    </div>
  );
}
