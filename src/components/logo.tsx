import Image from "next/image";
import logo from "@/images/logo.webp";

export function Logo({ className }: { className?: string }) {
  return <Image src={logo} alt="" loading="eager" sizes="64px" className={className} />;
}
