export default function Header({params}: {params: {slug: string}}) {
  return (
    <header className="bg-green-600 text-white p-4">
      <h1 className="text-2xl font-bold">Product Page for {params.slug}</h1>
    </header>
  );
}