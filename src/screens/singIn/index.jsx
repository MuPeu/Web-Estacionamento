import { useNavigation, useState } from '@react-navigation/native';
import Header from '../../components/header'
import './style.css'
import api from "../services/api";
import Input from '../../components/input';

export default function SingIn() {
    const navigation = useNavigation();
    const [usuario, setUsuario] = useState("");
    const [senha, setSenha] = useState("");

    async function handleLogin() {
        try {
            const res = await api.post("/api/usuario/login", {
                usuario,
                senha
            });
            alert(res.data);
            navigation.navigate('Home');
        } catch (err) {
            alert("Usuário ou senha incorretos");
        }
    }

    return (
        <div class='singInContainer'>
            <Header button="close" title="Login"/>
            <div class='inputContainer'>
                <Input place="Usuário" value={usuario} text={setUsuario}/>
                <Input place="Senha" value={senha} text={setSenha} secureTextEntry={true}/>
            </div>
            <div class='loginContainer'>
                <button onClick={handleLogin}>Login</button>
            </div>
        </div>
    )
}