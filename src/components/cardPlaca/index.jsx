import './style.css'
import { useNavigation } from '@react-navigation/native';

export default function CardPlaca(placa) {
    const navigation = useNavigation()
    return (
        <div class='placaContainer'>
            <button class='buttonRegistro' key={placa} onClick={() => navigation.navigate("Saida", { placa: placa })}>{placa}</button>
        </div>
    )
}