import { Link } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
// Versão leve (≈100 KB) da placa do tubarão; o placa.png original tem 3,5 MB
import placa from '../assets/Images/elements/placa-web.webp'

/**
 * Layout comum das páginas de retorno do Mercado Pago (/approved, /pending, /rejected).
 * Desktop: tubarão à esquerda e texto à direita. Mobile (md = até 768px): empilhado.
 */
const PaymentResult = ({ icon, label, labelClassName, title, children, orderId, action }) => (
  <div className='min-h-screen flex flex-col font-grotesk'>
    <Header />
    <section className='flex-grow flex items-center justify-center px-6 py-16 md:py-8'>
      <div className='w-full max-w-4xl flex items-center gap-12 md:flex-col md:gap-6'>
        <img
          src={placa}
          alt='Tubarão da Olimpo ao lado da placa de perigo'
          className='w-[380px] lg:w-[320px] md:w-[230px] h-auto shrink-0'
        />

        <div className='flex flex-col items-start md:items-center md:text-center'>
          <span className={`flex items-center gap-2 text-sm font-bold uppercase tracking-wider ${labelClassName}`}>
            {icon}
            {label}
          </span>

          <h1 className='mt-3 text-4xl md:text-3xl font-black text-[#1C1C1C] leading-tight'>
            {title}
          </h1>

          <div className='mt-4 text-lg md:text-base text-[#555] max-w-md space-y-2'>
            {children}
          </div>

          {/* Discreto: serve de referência se o cliente precisar falar com a loja */}
          {orderId && (
            <p className='mt-3 text-sm text-gray-400'>Pedido nº {orderId}</p>
          )}

          <Link
            to={action.to}
            className='mt-8 md:mt-6 px-8 py-3 rounded-sm bg-black text-[#F2A541] font-bold uppercase tracking-wide hover:shadow-lg hover:shadow-[#F2A541]/40 transition-shadow'
          >
            {action.label}
          </Link>
        </div>
      </div>
    </section>
    <Footer />
  </div>
)

export default PaymentResult
