import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { MdCheckCircle } from 'react-icons/md'
import { useCart } from '../context/CartProvider'
import PaymentResult from '../components/PaymentResult'

const Approved = () => {
  const { clearCart } = useCart();
  const [searchParams] = useSearchParams();

  // Limpa o carrinho UMA vez ao chegar aqui
  useEffect(() => {
    clearCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <PaymentResult
      icon={<MdCheckCircle className='text-xl' />}
      label='Pagamento aprovado'
      labelClassName='text-green-700'
      title='Valeu pela compra!'
      orderId={searchParams.get('orderId')}
      action={{ to: '/', label: 'Voltar para a loja' }}
    >
      <p>Seu pedido já está sendo preparado. Enviamos a confirmação com os detalhes para o seu e-mail.</p>
    </PaymentResult>
  )
}

export default Approved
