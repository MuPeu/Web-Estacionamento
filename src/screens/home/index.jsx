import { useNavigation } from '@react-navigation/native';
import Header from '../../components/header'
import './style.css'

export default function Home() {
    const navigation = useNavigation()

    return (
        <div class='homeContainer'>
            <Header button="close" title="Pytter Parking"/>
            <div class='buttonsContainer'>
                <button class='buttonHistorico' onClick={() => navigation.navigate('Historico')}>Historico</button>
                <button class='buttonEntrada' onClick={() => navigation.navigate('Entrada')}>Entrada</button>
                <button class='buttonSaida' onClick={() => navigation.navigate('Saida')}>Saida</button>
            </div>
        </div>
    )
}