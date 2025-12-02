import './style.css'

export default function Input(place, value, text) {
    return (
        <div class='inputContainer'>
           <input type="text" placeholder={place} value={value} onChangeText={text}/> 
        </div>
    )
}