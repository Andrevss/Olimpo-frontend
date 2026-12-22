import { FaXmark } from 'react-icons/fa6'
import PaymentResult from '../components/PaymentResult'

const Rejected = () => {
  // Aqui o carrinho NÃO é limpo: o cliente pode tentar de novo com outro meio de pagamento.
  // Sem número do pedido: ao tentar de novo pelo carrinho, um pedido novo é criado.
  return (
    <PaymentResult
      icon={<FaXmark className='text-xl' />}
      label='Pagamento recusado'
      labelClassName='text-[#B91C1C]'
      title='Deu ruim no pagamento'
      action={{ to: '/shipping', label: 'Voltar ao carrinho' }}
    >
      <p>O pagamento não foi aprovado. Confira os dados do cartão ou tente outro meio de pagamento, como o Pix.</p>
      <p className='text-base text-[#777]'>Seus itens continuam no carrinho.</p>
    </PaymentResult>
  )
}

export default Rejected
