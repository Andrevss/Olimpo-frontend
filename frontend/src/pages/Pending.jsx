import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BsHourglassSplit } from 'react-icons/bs'
import { useCart } from '../context/CartProvider'
import PaymentResult from '../components/PaymentResult'

const Pending = () => {
  const { clearCart } = useCart();
  const [searchParams] = useSearchParams();

  // O pedido já existe (ex.: Pix gerado e aguardando pagamento): o carrinho pode ser limpo.
  useEffect(() => {
    clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <PaymentResult
      icon={<BsHourglassSplit className='text-lg' />}
      label='Pagamento pendente'
      labelClassName='text-[#B7791F]'
      title='Quase lá!'
      orderId={searchParams.get('orderId')}
      action={{ to: '/', label: 'Voltar para a loja' }}
    >
      <p>Estamos aguardando a confirmação do seu pagamento. Assim que ela chegar, seu pedido entra em preparo e você recebe um e-mail.</p>
      <p className='text-base text-[#777]'>Pagou com Pix? Conclua o pagamento dentro do prazo indicado pelo Mercado Pago, senão as peças são liberadas para outros clientes.</p>
    </PaymentResult>
  )
}

export default Pending
