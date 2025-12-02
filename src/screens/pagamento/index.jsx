import { useNavigation } from '@react-navigation/native';
import Header from '../../components/header'
import './style.css'

export default function Pagamento() {
    const navigation = useNavigation()

    return (
        <div class='pagamentoContainer'>
            <Header button="back" title="Pagamento"/>
            <p>Total a pagar: R$ {valor_total.toFixed(2)}</p>
            <div class='buttonsContainer'>
                <button class='buttonDebito' onClick={() => navigation.navigate('Debito')}>Débito</button>
                <button class='buttonCredito' onClick={() => navigation.navigate('Credito')}>Crédito</button>
                <button class='buttonPIX' onClick={() => navigation.navigate('PIX')}>PIX</button>
            </div>
        </div>
    )
}