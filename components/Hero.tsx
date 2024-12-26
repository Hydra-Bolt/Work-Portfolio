import Image from "next/image";
const Hero = () => {
  return (
    <div className="flex flex-col items-center min-h-[80vh]">
      <div className="flex flex-col md:flex-row items-center mx-auto md:text-left max-w-screen-xl ml-auto mt-12">
        <div className="flex flex-col w-4/4 md:w-3/4 md:items-start">
          <div className="text-6xl">
            Hey, I&apos;m <span className="text-[#ECE03A]">Muneeb</span>
          </div>
          <div className="text-2xl mt-4">
            A Karachi-based Software Engineer specializing in AI-powered
            solutions. Passionate about creating innovative, scalable, and
            efficient tools that redefine user experiences across platforms.
          </div>
          <div className="mt-4">
            Currently a student at NED University and a freelancer on{" "}
            <span className="text-[#1DBF73]">Fiverr</span>
          </div>
        </div>
        <div className="md:mt-0 md:w-1/2 flex justify-center">
          <Image
            className="h-full max-w-xs md:max-w-sm"
            src="/muneeb-modified.png"
            alt="Muneeb"
            width={300}
            height={300}
          />
        </div>
      </div>
      <div className="mt-auto mb-4 justify-center hidden md:block">
        <a href="#works" className="animate-bounce text-4xl">
          ↓
        </a>
      </div>
    </div>
  );
};
export default Hero;
