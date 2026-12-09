const HoverCrad = () => {
  return (
    <div className="absolute top-1/2 left-1/2 bg-white/20 backdrop-blur-md -translate-x-1/2 overflow-clip -translate-y-1/2 border-2 border-white/20 h-130 w-200 rounded-2xl">
      <div className="h-10 w-full flex items-center  border-b border-white/30 backdrop-blur-md">
        <div className="flex gap-1.5 ml-4">
          <div className="bg-[#ff5f57] h-2.5 w-2.5 rounded-full cursor-pointer"></div>
          <div className="bg-[#febc2e] h-2.5 w-2.5 rounded-full cursor-pointer"></div>
          <div className="bg-[#28c840] h-2.5 w-2.5 rounded-full cursor-pointer"></div>
        </div>
      </div>
    </div>
  );
};
export default HoverCrad;
