import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Link, useParams } from 'react-router-dom';
import { getProdutoPorSlug } from '../data/products';
import { useCart } from '../context/CartProvider';
import { useEstoque, comEstoque } from '../hooks/useProducts';

const TamanhosDisponiveis = ['P', 'M', 'G', 'GG', 'XG'];

const Details = () => {
    const { slug } = useParams();
    const { estoque } = useEstoque();
    const produto = comEstoque(getProdutoPorSlug(slug), estoque);
    const [imagemAtual, setImagemAtual] = useState(produto?.imagemFrente);
    const [tamanhoSelecionado, setTamanhoSelecionado] = useState('');
    const [adicionado, setAdicionado] = useState(false);
    const { addToCart } = useCart();
    
    if (!produto) {
        return (
            <main className='font-grotesk min-h-screen flex flex-col'>
                <Header />
                <section className='flex-grow mt-5 flex items-center justify-center'>
                    <div className='text-center'>
                        <h2 className='text-2xl font-bold text-gray-800'>Produto não encontrado</h2>
                        <p className='text-gray-600 mt-2'>O produto que você está procurando não existe.</p>
                    </div>
                </section>
                <Footer />
            </main>
        );
    }

    // Função para verificar se o tamanho está disponível
    const isTamanhoDisponivel = (tamanho) => {
        if (!produto?.tamanhosDisponiveis) return true;
        return produto.tamanhosDisponiveis.includes(tamanho);
    };

    // Verificar se todos os tamanhos estão indisponíveis
    const todosTamanhosIndisponiveis = () => {
        if (!produto?.tamanhosDisponiveis) return false;
        return TamanhosDisponiveis.every(tamanho => !isTamanhoDisponivel(tamanho));
    };

    const handleAdicionarAoCarrinho = () => {
        if (todosTamanhosIndisponiveis()) {
            return; // Não permite adicionar se todos tamanhos estão indisponíveis
        }
        
        if (!tamanhoSelecionado) {
            alert('Selecione um tamanho!');
            return;
        }
        addToCart(produto, tamanhoSelecionado);
        setAdicionado(true);
        setTimeout(() => setAdicionado(false), 2500);
    };

    const handleSelecionarTamanho = (tamanho) => {
        if (isTamanhoDisponivel(tamanho)) {
            setTamanhoSelecionado(tamanho);
        }
    };

    const indisponivel = todosTamanhosIndisponiveis();

    const botaoComprar = (extraClasses = '') => (
        <button
            onClick={handleAdicionarAoCarrinho}
            disabled={indisponivel}
            className={`font-bold py-3 px-6 rounded uppercase tracking-wide transition-colors ${extraClasses}
                ${indisponivel
                    ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                    : 'bg-[#F2A541] hover:bg-orange-500 text-white'
                }`}
        >
            {indisponivel ? 'Esgotado' : 'Adicionar ao carrinho'}
        </button>
    );

    return (
        // pb extra no mobile para o conteúdo não ficar escondido atrás da barra fixa de compra
        <main className='font-grotesk min-h-screen flex flex-col md:pb-24'>
            <Header />
            <section className='flex-grow mt-5 md:mt-2'>
                <div className='w-[95%] sm:w-[90%] lg-w-[90%] h-full mx-auto '>
                    <div className='flex flex-wrap justify-center gap-4 md:gap-2'>
                        <div className='flex md:flex-col-reverse md:w-full'>
                            {/* Miniaturas: coluna ao lado no desktop, linha embaixo da foto no mobile */}
                            <div className='flex flex-col gap-2 md:mr-0 mr-5 mt-[1.25rem] md:mt-2 md:flex-row md:justify-center'>
                                {produto && [produto.imagemFrente, produto.imagemCostas].map((img, i) => (
                                    <img
                                        key={i}
                                        className={`w-[90px] h-[110px] md:w-[64px] md:h-[64px] object-contain cursor-pointer border ${imagemAtual === img ? 'border-[#F2A541]' : 'border-gray-200'
                                            } hover:border-[#F2A541] transition-all `}
                                        src={img}
                                        alt={`Foto ${i === 0 ? 'da frente' : 'das costas'}`}
                                        onClick={() => setImagemAtual(img)}
                                    />
                                ))}
                            </div>
                            <div className='flex mt-[1.25rem] md:mt-0 md:w-full md:justify-center'>
                                {/* No mobile a altura segue a largura (quadrado), em vez dos 550px fixos
                                    que deixavam uma faixa branca enorme acima e abaixo da camisa */}
                                <img
                                    className='h-[550px] md:h-auto md:aspect-square md:max-h-[50vh] w-full object-contain transition-all duration-300'
                                    src={imagemAtual}
                                    alt={produto?.nome}
                                />
                            </div>
                        </div>
                        <div className='w-[30%] md:w-[100%] md:p-2 flex flex-col gap-5 md:gap-4 ml-6 md:ml-0 md:mt-0'>
                            <div className='text-[#0D0D0D]'>
                                <h3 className='text-3xl md:text-2xl font-black relative inline-block p-1 after:block after:h-[2px] after:w-full after:bg-[#F2A541] after:mt-1'>
                                    {produto?.nome}
                                </h3>
                                {produto && (
                                    <h4 className='mt-3 text-xl font-semibold'>{produto.preco}</h4>
                                )}
                            </div>

                            <div>
                                <span className="font-semibold text-gray-800">Tamanho:</span>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {TamanhosDisponiveis.map((t) => {
                                        const disponivel = isTamanhoDisponivel(t);
                                        return (
                                            <button
                                                key={t}
                                                onClick={() => handleSelecionarTamanho(t)}
                                                disabled={!disponivel}
                                                className={`
                                                    w-11 h-10 flex items-center justify-center 
                                                    rounded border transition-all text-sm font-semibold
                                                    ${!disponivel 
                                                        ? 'bg-gray-300 text-gray-500 border-gray-300 cursor-not-allowed opacity-50' 
                                                        : tamanhoSelecionado === t
                                                            ? 'bg-[#F2A541] text-white border-white'
                                                            : 'bg-white text-black border-gray-300 hover:border-[#F2A541] cursor-pointer'
                                                    }
                                                `}
                                            >
                                                {t}
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>

                            {/* Desktop: botão logo abaixo dos tamanhos. No mobile ele fica na barra fixa */}
                            {botaoComprar('md:hidden')}
                            {adicionado && (
                                <p className='text-sm text-green-700 font-semibold -mt-2 md:hidden'>
                                    Adicionado ao carrinho! <Link to='/shipping' className='underline'>Ver carrinho</Link>
                                </p>
                            )}

                            <span className='text-base text-justify text-gray-600 font-grotesk'>
                                {produto?.descDetalhada}
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mobile: barra fixa com preço e botão, sempre visível sem precisar rolar */}
            <div className='hidden md:flex fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] px-4 py-3 items-center gap-3'>
                <div className='flex flex-col leading-tight min-w-0'>
                    <span className='text-xs text-gray-500 truncate'>
                        {adicionado
                            ? <Link to='/shipping' className='text-green-700 font-semibold underline'>Adicionado! Ver carrinho</Link>
                            : tamanhoSelecionado ? `Tamanho ${tamanhoSelecionado}` : 'Escolha o tamanho'}
                    </span>
                    <span className='text-lg font-bold text-[#1C1C1C]'>{produto?.preco}</span>
                </div>
                {botaoComprar('flex-1')}
            </div>
            <Footer />
        </main>
    )
}

export default Details