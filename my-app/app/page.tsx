"use client"
import Image from "next/image";
import { usePathname,useRouter } from "next/navigation";
export default function Home() {
  const pathname = usePathname();
  const router = useRouter();
  return (
    <>
    <div>
      <h1>I am component </h1>

      <button className="bg-orange-400 h-12 w-24" onClick={() => router.push('/dashboard')}>Go to Dashboard</button>
    </div>
    </>
  );
}
