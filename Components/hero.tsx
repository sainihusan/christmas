import CountdownTimer from "./countdowntimer";

export default function Hero() {
  const targetDate = new Date("Dec 16, 2025 18:37:25").getTime();

  return (
    <div className="min-h-screen bg-red-700 relative overflow-hidden flex flex-col lg:flex-row h-auto lg:h-[665px]">

      <img
        src="/Christmas(5)1.png"
        alt="top decor"
        className="absolute top-0 left-0 w-full z-0"
      />

      <div className="w-full lg:w-[38%] relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left pt-16 lg:pt-[130px] px-6 lg:pl-[100px] text-white">
        <img
          src="/christmas(3)2.png"
          alt="side decor"
          className="hidden lg:block absolute top-[65px] left-[6px] w-24"
        />

        <img
          src="/christmas(3)1.png"
          alt="bottom decor"
          className="hidden lg:block absolute bottom-[40px] left-[20px] w-24"
        />

        <p className="text-[24px] xl:text-[40px] lg:text-[30px] font-bold">
          Special Offer
        </p>

        <div className="leading-[60px] xl:leading-[90px] lg:leading-[75px]">
          <p className="text-[48px] xl:text-[60px] lg:text-[45px]  font-bold">
            Christmas
          </p>
          <p className="text-[55px] xl:text-[75px] lg:text-[55px] lg:mb-4 font-bold mb-4">
            BIG SALE
          </p>
        </div>

        <CountdownTimer targetDate={targetDate} />
      </div>

      <div className="w-full lg:w-[62%] relative flex flex-col items-center lg:items-start px-6 lg:px-0">

        <div className="flex flex-col">
          <img src="christmas(3)4.png" alt="middle-decor" className="lg:relative right-[100px] top-[30px] hidden lg:block" />
          <p className="mt-4 xl:text-[30px] lg:text-[25px] md:text-[25px]  text-center  text-[#BBFF9E] font-semibold leading-tight lg:absolute lg:top-[160px] xl:-left-[70px] lg:-left-[50px] xl:top-[190px] ">
            Don’t Miss Out – Premium<br />
            Free for a Month!
          </p>
        </div>


        <img
          src="/Christmas(4)1.png"
          alt="santa"
          className="relative z-30 w-[300px] xl:w-auto xl:absolute xl:right-[174px] xl:top-[160px]  lg:absolute lg:right-[120px] lg:top-[170px]"
        />

        <img
          src="/Christmas(1)1.png"
          alt="decor"
          className=" lg:block relative z-10  lg:h-[600px] w lg:absolute lg:right-0 lg:bottom-0"
        />

      </div>
    </div>
  );
}
