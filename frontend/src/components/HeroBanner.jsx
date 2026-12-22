import { Link } from 'react-router-dom';
import bannerDesktop from '../assets/Images/banner/hellcife-desktop.jpeg';
import bannerMobile from '../assets/Images/banner/hellcife-mobile.webp';

const HeroBanner = ({ produtoSlug = 'regata-hellcife' }) => (
    <section className='relative w-full bg-black font-grotesk'>
        <picture>
            <source media='(max-width: 768px)' srcSet={bannerMobile} />
            <img
                src={bannerDesktop}
                alt='Pessoas vestindo a Regata Hellcife à noite em Recife'
                className='w-full h-auto md:aspect-[4/5] md:object-cover'
            />
        </picture>

        {/* Faixa escura no rodapé da foto para o texto ficar legível sem esconder as pessoas */}
        <div className='absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent pt-16 pb-6 md:pt-28 md:pb-6'>
            <div className='w-[90%] max-w-6xl mx-auto flex items-end justify-between gap-6 md:flex-col md:items-stretch md:gap-4'>
                <div className='md:text-center'>
                    <span className='text-xs font-bold uppercase tracking-[0.25em] text-[#F2A541]'>
                        Novo drop
                    </span>
                    <h2 className='mt-1 text-3xl md:text-[28px] font-black text-white leading-tight'>
                        Hellcife disponível agora
                    </h2>
                </div>
                <Link
                    to={`/product/${produtoSlug}`}
                    className='shrink-0 text-center px-10 py-3 rounded-sm bg-[#F2A541] text-black font-bold uppercase tracking-wide hover:bg-white transition-colors'
                >
                    Comprar agora
                </Link>
            </div>
        </div>
    </section>
);

export default HeroBanner;
