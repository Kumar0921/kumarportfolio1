export default function Header() {
  return (
    <header className="w-full py-5 px-8 flex justify-between items-center shadow-sm bg-white fixed top-0 left-0 z-50">
      <h1 className="text-2xl font-bold bg-gradient-accent bg-clip-text text-transparent">
        MyPortfolio
      </h1>
      <nav className="space-x-6 text-midText font-medium">
        <a href="#about" className="hover:text-accentStart">About</a>
        <a href="#projects" className="hover:text-accentEnd">Projects</a>
        <a href="#contact" className="hover:text-accentStart">Contact</a>
      </nav>
    </header>
  );
}
