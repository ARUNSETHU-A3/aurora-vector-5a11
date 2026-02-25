export default function Footer() {
  return (
    <footer className="bg-[#050506] border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-white/60">
          <div className="text-sm">
            <span className="font-semibold">Developer:</span> Arun
          </div>
          <div className="text-sm">
            <span className="font-semibold">Owner:</span> Ragava
          </div>
        </div>
      </div>
    </footer>
  );
}