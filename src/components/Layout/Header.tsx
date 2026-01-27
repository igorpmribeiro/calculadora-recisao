import { CalculatorIcon } from "@heroicons/react/24/outline";

export function Header() {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <CalculatorIcon className="h-6 w-6 text-white" />
            </div>
            <span className="text-lg font-bold text-slate-900 tracking-tight">
              Rescisão<span className="text-indigo-600">Fácil</span>
            </span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-indigo-600 transition-colors">Calculadora</a>
            <a href="#faq" className="hover:text-indigo-600 transition-colors">Dúvidas Frequentes</a>
            <a href="#sobre" className="hover:text-indigo-600 transition-colors">Sobre</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
