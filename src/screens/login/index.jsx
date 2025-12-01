import Header from '../../components/header'
import './style.css'

export default function Login() {
    return (
        <LoginContainer class='loginContainer'>
            <Header title="Pytter Parking"/>
            <div className="buttonsContainer">
                <button class='buttonSingIn' onClick={() => navigator.goTo(SingIn)}>
                    <p>Entrar</p>
                </button>
                <button class='buttonSingUp' onClick={() => navigator.goTo(SingUp)}>
                    <p>Cadastrar-se</p>
                </button>
            </div>
        </LoginContainer>
    )
}