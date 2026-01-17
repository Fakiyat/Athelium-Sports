import Image from "next/image";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex">
      {/* Left side login page image */}
      <div className="hidden md:flex w-1/2 relative ">
        <Image
          src="/images/login-frame.png"
          alt="Login-Left-side"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
          className="object-cover"
          fill
        />
      </div>
      {/* Right side login page  */}
      <div className="w-full md:w-1/2 flex flex-col relative px-4 py-4 bg-white">
        <div className="relatve flex items-center justify-center pt-10  ">
          <div className="flex items-center justify-center gap-2">
            <Image
              src="/images/logo.png"
              alt="Logo"
              width={40}
              height={30}
              priority
            />
            <h1 className="text-2xl font-semibold text-green-600">Athelium</h1>
          </div>
        </div>

        {/* Center login page */}
        <div className="flex flex-row items-center ">{children}</div>
      </div>
    </div>
  );
}
