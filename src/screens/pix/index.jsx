import { useNavigation } from '@react-navigation/native';
import Header from '../../components/header'
import './style.css'

export default function PIX() {
    const navigation = useNavigation()

    return (
        <div class='pixContainer'>
            <Header button="close" title="PIX"/>
            <div class='qrContainer'>
                <img src="../../assets/imgs/qrCode.png" alt="Qr-Code" />
            </div>
        </div>
    )
}