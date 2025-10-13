import Image from "next/image";
export default function Footer() {
  return (
    <footer className="bg-blue text-white mt-12">
      <div className="mx-auto max-w-7xl p-4 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} REESET Truck & Trailer Ltd. All rights reserved.
        </p>
        <div className="mt-4 flex justify-center">
          <Image
            src="/innovyom-logo.jpeg"
            alt="Innovyom Logo"
            width={120}
            height={40}
            className="opacity-80 hover:opacity-100 transition"
            priority
          />
        </div>
        <p className="text-sm text-white/80 mt-1">Designed and created by Innovyom AI Solutions</p>
      </div>
    </footer>
  );
}
