import { Link } from "react-router";

function Hero() {
  return (
    <section className="flex justify-between flex-col-reverse lg:flex-row items-center gap-5 lg:gap-20 lg:m-20 p-10 ">
      <div className="flex flex-col gap-6">
        <h1 className=" text-2xl lg:text-4xl font-bold">
          Pick the perfect movie—together🍿
        </h1>
        <h2 className="text-lg lg:text-xl text-pink-500 font-bold">
          No more endless scrolling or indecisive nights.
        </h2>
        <p>
          Swipe through movies with your partner in real-time. Match on what you
          both like. Watch what you both love.
        </p>
        <p>Start swiping. Start bonding💗.</p>
        <div className="flex gap-5 flex-col md:flex-row">
          <Link to="/app" className="btn btn-primary lg:btn-lg">
            Get Started 👉
          </Link>
          <button className="btn btn-secondary lg:btn-lg">
            See how it Works 🎥
          </button>
        </div>
      </div>
      <div className="rounded-sm overflow-hidden max-w-[600px]">
        <img src="images/couple.jpg" className="h-full w-full" />
      </div>
    </section>
  );
}

export default Hero;
