import Image from "next/image";

export default function Home() {

  return (
    <>
    <h1>I am Home</h1>
    {/* <img src="https://tse2.mm.bing.net/th/id/OIP.WGNVoNvCplseTrYKgXgyhAHaEK?pid=Api&P=0&h=180" alt="image" width={500} height={500} />
    
  */}

  <Image src="https://images.unsplash.com/photo-1524591431555-cc7876d14adf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8c2xpZGVyfGVufDB8fDB8fHww" alt="image" width={500} height={500} />

    </>
  );
}
