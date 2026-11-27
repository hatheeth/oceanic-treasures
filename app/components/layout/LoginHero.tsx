
import Image from "next/image";

export default function LoginHero() {
    return (
        <div className="w-full max-w-md flex flex-col rounded-sm overflow-hidden">


            <div className="relative w-full h-[400px]">
                <Image
                    src="/images/loginHero.jpg"
                    alt="A coastal bookshelf with a seahorse figurine and a glass vase"
                    fill
                    className="object-cover"
                    priority
                />
            </div>


            <div className="bg-[#E6EDEA] p-8 md:p-10" >
                <p className="text-xs tracking-widest text-teal-800 mb-3 uppercase font-medium ">
                    Sea-Inspired, Home-Loved.
                </p>
                <h2 className="text-3xl md:text-4xl font-serif text-[#173F40] mb-4 leading-tight ">
                    A little sea.<br />A lot of soul.
                </h2>
                <p className="text-sm text-teal-900 leading-relaxed ">
                    Your favourite finds, familiar comforts, and little
                    treasures — all in one place.
                </p>
            </div>

        </div>
    );
}