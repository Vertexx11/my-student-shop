import Image from "next/image";
import Link from "next/link";


function Profile() {
  return (
    <div>
      <Image src="/profile.png" alt="Profile Picture" width={150} height={150} />
    </div>
  );
}

export default function HomePage() {
  return (
    <main>
      <Profile />
      <div>
        <h1>Welcome to 67162110298-9 อติวิชญ์ กิสันเทียะ Shop</h1>
        <p>This is the main page of the student shop application.</p>
        <Link href="/about">Go to About Page</Link>
      </div>
      
      <Link 
        href="/products/book" 
        className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition-colors"
      >
        Book Detail
      </Link>
    </main>
  );
}