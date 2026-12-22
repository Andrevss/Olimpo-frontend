import { useNavigate } from 'react-router-dom';

/**
 * Destaque do drop atual no topo da página inicial.
 * O produto vem de secoesProdutos.destaque (data/products.js), já com preço e estoque do banco.
 * Breakpoints do projeto são "desktop-first": md: vale para telas de até 768px.
 */
const FeaturedDrop = ({ produto }) => {
    const navigate = useNavigate();
    if (!produto) return null;

    const ordem = ['P', 'M', 'G', 'GG', 'XG'];
    const tamanhos = [...(produto.tamanhosDisponiveis ?? [])]
        .sort((a, b) => (ordem.indexOf(a) + 99 * (ordem.indexOf(a) < 0)) - (ordem.indexOf(b) + 99 * (ordem.indexOf(b) < 0)));
    const esgotado = Array.isArray(produto.tamanhosDisponiveis) && tamanhos.length === 0;
    const irParaProduto = () => navigate(`/product/${produto.slug}`);

    return (
        <section className='w-[90%] md:w-[95%] max-w-6xl mx-auto mb-16 md:mb-10 font-grotesk'>
            <div className='grid grid-cols-2 md:grid-cols-1 items-center gap-10 md:gap-2 px-10 py-8 md:px-5 md:py-6'>

                {/* Foto: frente, e costas ao passar o mouse (desktop) */}
                <div className='relative group cursor-pointer' onClick={irParaProduto}>
                    <img
                        src={produto.imagemFrente}
                        alt={produto.nome}
                        className='w-full aspect-square max-h-[480px] md:max-h-[42vh] object-contain transition-opacity duration-500 group-hover:opacity-0'
                    />
                    <img
                        src={produto.imagemCostas}
                        alt=''
                        className='w-full aspect-square max-h-[480px] md:max-h-[42vh] object-contain absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100'
                    />
                </div>

                <div className='flex flex-col items-start md:items-center md:text-center'>
                    <span className='text-xs font-bold uppercase tracking-[0.25em] text-[#F2A541]'>
                        Novo drop
                    </span>
                    <h2 className='mt-2 text-5xl lg:text-4xl md:text-3xl font-black text-[#1C1C1C] leading-tight'>
                        {produto.nome}
                    </h2>
                    <p className='mt-4 md:mt-3 text-gray-600 max-w-md md:text-sm'>
                        {produto.descricao}
                    </p>

                    <span className='mt-5 md:mt-4 text-2xl font-bold text-[#1C1C1C]'>{produto.preco}</span>
                    {!esgotado && tamanhos.length > 0 && (
                        <span className='mt-1 text-sm text-gray-500'>Tamanhos: {tamanhos.join(' · ')}</span>
                    )}

                    <button
                        onClick={irParaProduto}
                        className={`mt-6 md:mt-5 px-10 py-3 md:w-full rounded-sm font-bold uppercase tracking-wide transition-shadow
                            ${esgotado
                                ? 'bg-gray-300 text-gray-600'
                                : 'bg-black text-[#F2A541] hover:shadow-lg hover:shadow-[#F2A541]/80'}`}
                    >
                        {esgotado ? 'Esgotado' : 'Comprar agora'}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FeaturedDrop;
