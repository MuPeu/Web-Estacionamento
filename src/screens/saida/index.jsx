import { useNavigation, useRoute } from '@react-navigation/native';
import Header from '../../components/header'
import api from "../services/api";
import './style.css'
import Input from '../../components/input';

export default function Saida() {
    const navigation = useNavigation();
    const route = useRoute();
    const { placa } = route.params || {};

    async function registrarSaida() {
        try {
            const response = await api.put(`/saida/${placa}`);
            const carro = response.data;
            Alert.alert(
                "Saída registrada",
                `Veículo ${placa} - Valor total: R$ ${carro.valor_total.toFixed(2)}`
            );
            navigation.navigate("Pagamento", { valor_total: carro.valor_total });
        } catch (error) {
            console.error(error);
            Alert.alert("Erro", "Falha ao registrar saída.");
        }
    }

    return (
        <div class='saidaContainer'>
            <Header button="back" title="Saída"/>
            <div class='inputContainer'>
                <Input place="Placa" value={placa} text={() => {}} editable={false}/>
            </div>
            <div class='pagarContainer'>
                <button onClick={registrarSaida}>Pagar</button>
            </div>
        </div>
    )
}