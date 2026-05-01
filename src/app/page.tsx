export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <div className="text-center">
        <h1 className="text-7xl font-bold tracking-widest text-yellow-400 uppercase" style={{ fontFamily: "var(--font-dm-sans)" }}>
          Harvey Specter
        </h1>
        <p className="mt-4 text-lg tracking-widest text-zinc-500 uppercase">
          The best closer in New York City
        </p>
      </div>
    </div>
  );
}
