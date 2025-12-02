import Header from '../../components/header'
import './style.css'

export default function Login() {
    return (
        <div class='loginContainer'>
            <Header title="Pytter Parking"/>
            <div className="buttonsContainer">
                <button class='buttonSingIn' onClick={() => navigator.goTo(SingIn)}>Entrar</button>
                <button class='buttonSingUp' onClick={() => navigator.goTo(SingUp)}>Cadastrar-se</button>
            </div>
        </div>
    )
}