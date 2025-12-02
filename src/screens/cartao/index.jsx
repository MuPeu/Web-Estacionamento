import Header from '../../components/header'
import Input from '../../components/input'
import { useNavigation } from '@react-navigation/native';
import './style.css'

export default function Cartao() {
    const navigation = useNavigation()
    return (
        <div class='cartaoContainer'>
            <Header button="back" title="Cartão"/>
            <div class='inputGroup'>
                <Input place="Número do Cartão"/>
                <Input place="Títular do Cartão"/>
                <Input place="Validade: Mês e Ano"/>
                <Input place="Código de Segurança"/>
            </div>
            <button onClick={() => navigation.navigate('Home')}>Pagar</button>
        </div>
    )
}