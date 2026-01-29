import { useState } from 'react'
import './index.css'
import Input from './components/input'

function App() {

  const [password,setPassword] = useState("")
  const [copyText,setCopytext] = useState("Copiar")
  const [customsize, setcustomsize] = useState(12)

  const [showInput,setShowInput] = useState(false)

  const passwordSize = showInput ? customsize : 8
  
  function generate() {
    const characters = "'1234567890-=!@#$%¨&*()_+qwertyuiop[asdfghjklç~]zxcvbnm,.;/QWERTYUIOP{ASDFGHJKLÇ^}ZXCVBNM<>:?"
    let newPassoword= ""

    for (let i = 0; i < passwordSize; i++) {
      const position = Math.floor(Math.random() * characters.length)
      newPassoword += characters[position]
    }
    setPassword(newPassoword)
    setCopytext("Copiar")
  }

  function copyToClipboard() {
    window.navigator.clipboard.writeText (password)
    setCopytext("Copiado!")
  }

  return (
    <div className='App'>
      <h1>Gerador de Senha</h1>
      <div>
        <label htmlFor='showInput'>Customizar o tamanho:</label>
        <input 
        type='checkbox' 
        id='showInput'
        value={showInput}
        onChange={()=> setShowInput(currentState => !currentState)}
        />
      </div>
      {showInput ? (
      <div>
        <label htmlFor='passwordSize'>Tamanho:</label>
        <Input passwordSize={customsize} setPasswordSize={setcustomsize} />
      </div>
      ) : null}
      <button onClick={generate}>Gerar senha de {passwordSize}caracteres</button>
      <button onClick={copyToClipboard}>{copyText}</button>
      <div>{password}</div>
    </div>

  )
}

export default App
