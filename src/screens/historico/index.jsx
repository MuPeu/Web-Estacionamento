import { useNavigation } from '@react-navigation/native';
import api from "../../services/api.js";
import Header from '../../components/header'
import CardPlaca from '../../components/cardPlaca';
import './style.css'

export default function Historico() {
    const navigation = useNavigation();
    
    const [carros, setCarros] = useState([]);
    const [loading, setLoading] = useState(true);

    async function carregarCarros() {
        try {
            const response = await api.get("/");
            setCarros(response.data.filter(c => !c.horario_saida));
        } catch (error) {
            Alert.alert("Erro", "Não foi possível carregar o histórico.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        const unsubscribe = navigation.addListener("focus", carregarCarros);
        return unsubscribe;
    }, [navigation]);

    return (
        <div class='historicoContainer'>
            <Header button="back" title="Histórico"/>
            {loading ? (
                <div class='activityIndicator'/>
            ) : (
                <>
                    <p>{carros.length} / 50</p>
                    <div class='buttonsHistorico'>
                        {carros.map((carro) => (
                            <CardPlaca placa={carro.id_placa} />
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}