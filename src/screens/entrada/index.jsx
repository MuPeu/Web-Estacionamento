import { useNavigation } from '@react-navigation/native';
import Header from '../../components/header'
import Input from '../../components/input'
import api from "../services/api";
import './style.css'

export default function Entrada() {
    const navigation = useNavigation();

    const [placa, setPlaca] = useState("");
    const [modelo, setModelo] = useState("");
    const [cor, setCor] = useState("");
    const [hora, setHora] = Date.now();

    async function registrarEntrada() {
        if (!placa || !modelo) {
            Alert.alert("Atenção", "Preencha todos os campos obrigatórios!");
            return;
        }

        try {
            await api.post("/entrada", { 
                id_placa: placa, 
                modelo,
                cor,
                entrada: hora
            });
            Alert.alert("Sucesso", "Entrada registrada com sucesso!");
            setPlaca("");
            setModelo("");
            setCor("");
            setHora(Date.now());
            navigation.navigate("Home");
        } catch (error) {
            console.error("Erro ao registrar entrada:", error);
            Alert.alert("Erro", "Não foi possível registrar a entrada.");
        }
    }

    return (
        <div class='entradaContainer'>
            <Header button="back" title="Entrada"/>
            <div class='inputGroup'>
                <Input place="Placa" value={placa} text={setPlaca}/>
                <Input place="Modelo" value={modelo} text={setModelo}/>
                <Input place="Cor" value={cor} text={setCor}/>
            </div>
            <button onClick={registrarEntrada}>Enviar</button>
        </div>
    )
}