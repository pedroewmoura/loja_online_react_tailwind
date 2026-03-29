
// 1. Simulando uma lista de produtos que viria de um banco de dados
const listaProdutos = [
  {
    id: 1,
    nome: "Tênis Nike Revolution",
    categoria: "Corrida",
    preco: "R$ 399,90",
    imagem: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    corDestaque: "bg-orange-500"
  },
  {
    id: 2,
    nome: "Mochila Explorer",
    categoria: "Acessórios",
    preco: "R$ 259,00",
    imagem: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    corDestaque: "bg-blue-500"
  },
  {
    id: 3,
    nome: "Fone Wireless Pro",
    categoria: "Eletrônicos",
    preco: "R$ 899,00",
    imagem: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    corDestaque: "bg-purple-500"
  }
];

function App() {
  return (
    // CONTAINER PRINCIPAL
    // min-h-screen: Garante que o fundo cubra a tela toda
    // bg-slate-100: Cor de fundo cinza clara
    // flex-wrap: Permite que os cards pulem para a linha de baixo em telas menores
    <div className="min-h-screen bg-slate-100 flex flex-wrap justify-center items-center gap-6 p-8 font-sans">
      
      {/* TÍTULO DA AULA (Opcional) */}
      <div className="w-full text-center mb-4">
        <h1 className="text-3xl font-bold text-slate-800">Minha Loja Tech</h1>
        <p className="text-slate-500">Aula de React + Tailwind CSS v4</p>
      </div>

      {/* RENDERIZAÇÃO DA LISTA */}
      {listaProdutos.map((produto) => (
        
        // CARD UNITÁRIO
        // group: Permite criar efeitos nos filhos quando passamos o mouse no pai
        // duration-300: Velocidade da animação (0.3 segundos)
        <div 
          key={produto.id} 
          className="group relative bg-white w-72 rounded-3xl shadow-xl overflow-hidden transition-all duration-300 hover:-translate-y-3 hover:shadow-2xl"
        >
          
          {/* ÁREA DA IMAGEM */}
          <div className="h-56 overflow-hidden">
            <img 
              src={produto.imagem} 
              alt={produto.nome} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          {/* CONTEÚDO DO CARD */}
          <div className="p-6">
            {/* Tag de Categoria */}
            <span className={`text-[10px] font-bold text-white px-2 py-1 rounded-md uppercase tracking-wider ${produto.corDestaque}`}>
              {produto.categoria}
            </span>

            {/* Título do Produto */}
            <h3 className="mt-3 text-xl font-bold text-slate-800">
              {produto.nome}
            </h3>

            {/* Descrição Curta (Fixa para todos para simplificar) */}
            <p className="mt-2 text-sm text-slate-500 leading-relaxed">
              Alta performance e design exclusivo para o seu dia a dia.
            </p>

            {/* RODAPÉ DO CARD: Preço e Botão */}
            <div className="mt-6 flex justify-between items-center">
              <span className="text-2xl font-black text-slate-900">
                {produto.preco}
              </span>

              {/* Botão com efeito de escala no clique */}
              <button className="bg-slate-900 text-white p-3 rounded-xl hover:bg-indigo-600 transition-colors active:scale-90">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="20" height="20" 
                  viewBox="0 0 24 24" fill="none" 
                  stroke="currentColor" strokeWidth="2.5" 
                  strokeLinecap="round" strokeLinejoin="round"
                >
                  <circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/>
                  <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      ))}

    </div>
  );
}

export default App;