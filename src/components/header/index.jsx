import './style.css'
import { useNavigation } from '@react-navigation/native';

export default function Header(button, title) {
    const navigation = useNavigation()

    if (button = "back"){
        navigatorAction = navigator.goBack()
        url = "../../assets/imgs/back.svg"
    }
    else if (button = "close"){
        navigatorAction = navigator.goHome()
        url = "../../assets/imgs/close.svg"
    }
    else if (button = null){
        url = null
    }

    return (
        <div class='headerContainer'>
            <button onClick={navigatorAction}>
                <img src={url} alt='Header Button'/>
            </button>
            <h1>{title}</h1>
        </div>
    )
}