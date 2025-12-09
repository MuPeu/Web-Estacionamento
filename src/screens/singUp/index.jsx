import { useNavigation } from '@react-navigation/native';
import Header from '../../components/header'
import api from "../services/api";
import './style.css'
import Input from '../../components/input';

export default function SingUp() {
    const navigation = useNavigation();
    const [usuario, setUsuario] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmaSenha, setConfirmaSenha] = useState("");

    async function handleSingUp() {
        if (senha !== confirmaSenha) {
            alert("Senhas não coincidem");
            return;
        }

        try {
            const response = await api.post("/api/usuarios/cadastro", {
                usuario,
                senha,
                confirmaSenha
            });
            console.log("Resposta da API:", response.data);
            alert("Usuário criado com sucesso!");
            navigation.navigate('SingIn');
        } catch (err) {
            console.log("Erro ao criar usuário:", err.response?.data || err.message);
            alert("Erro ao criar usuário: " + (err.response?.data || err.message));
        }
    }

    return (
        <div class='singUpContainer'>
            <Header button="close" title="Cadastro"/>
            <div class='inputContainer'>
                <Input place="Usuário" value={usuario} onChangeText={setUsuario} />
                <Input place="Senha" value={senha} onChangeText={setSenha} secureTextEntry={true} />
                <Input place="Confirmar Senha" value={confirmaSenha} onChangeText={setConfirmaSenha} secureTextEntry={true} />
            </div>
            <div class='criarContaContainer'>
                <button onClick={handleSingUp}>Criar Conta</button>
            </div>
        </div>
    )
}