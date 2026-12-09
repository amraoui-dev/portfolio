import type { ReactNode } from "react";

const Background = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen w-full bg-[url('/bg.jpg')] bg-cover bg-fixed bg-no-repeat bg-center">
      {children}
    </div>
  );
};
export default Background;
