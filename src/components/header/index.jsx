import './style.css'

export default function Header(button, title) {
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
        <HeaderContainer class='headerContainer'>
            <button onClick={navigatorAction}>
                <img src={url} alt='Header Button' />
            </button>
            <h1>{title}</h1>
        </HeaderContainer>
    )
}