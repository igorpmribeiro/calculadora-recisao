export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Sobre a Calculadora</h3>
            <p className="text-sm leading-relaxed">
              Ferramenta desenvolvida para auxiliar trabalhadores e pequenas empresas a estimar valores de rescisão contratual com base nas regras vigentes da CLT (2026).
            </p>
          </div>
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Links Úteis</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog Jurídico</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Aviso Legal</h3>
            <p className="text-xs leading-relaxed">
              Os cálculos realizados neste site são meramente informativos e não substituem o cálculo oficial realizado pelo departamento pessoal da empresa ou homologado pelo sindicato.
            </p>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 text-center text-xs">
          <p>&copy; {currentYear} RescisãoFácil. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
