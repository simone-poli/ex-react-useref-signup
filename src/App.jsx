import { useState } from "react"


function App() {

  const [name, setName] = useState("")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [specialization, setSpecialization] = useState("")
  const [experience, setExperience] = useState("")
  const [autoDescription, setAutoDescription] = useState("")
  const [errors, setErrors] = useState({})



  const validateForm = () => {
    const newErrors = {}

    if (!name) newErrors.name = "Il nome è obbligatorio"
    if (!username) newErrors.username = "Lo username è obbligatorio"
    if (!password) newErrors.password = "La password è obbligatoria"
    if (!specialization) newErrors.specialization = "La specializzazione è obbligatoria"
    if (!experience || Number(experience) <= 0) {
      newErrors.experience = "Inserisci un numero positivo";
    }
    if (!autoDescription) newErrors.autoDescription = "La descrizione è obbligatoria"

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }



  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validateForm()) return;

    const formData = {
      name,
      username,
      password,
      specialization,
      experience,
      autoDescription
    }
    console.log(formData)
  }

  return (
    <>

      <form action="" className="form" onSubmit={handleSubmit}>
        <label htmlFor="name">Nome Completo</label>
        <input
          type="text"
          placeholder="Nome completo"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <span className="error">{errors.name}</span>}

        <label htmlFor="username">Username</label>
        <input
          type="text"
          placeholder="username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        {errors.username && <span className="error">{errors.username}</span>}


        <label htmlFor="password">Password</label>
        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label htmlFor="">Specializzazione</label>
        <select value={specialization} onChange={(e) => setSpecialization(e.target.value)}>
          <option value="full stack">Full Stack</option>
          <option value="frontedn">Frontend</option>
          <option value="backend">Backend</option>
        </select>
        {errors.specialization && <span className="error">{errors.specialization}</span>}

        <label htmlFor="">Anni di esperienza</label>
        <input
          type="number"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
        />
        {errors.experience && <span className="error">{errors.experience}</span>}

        <label htmlFor="">Breve autodescrizione</label>
        <textarea
          name=""
          id=""
          value={autoDescription} onChange={(e) => setAutoDescription(e.target.value)}>

        </textarea>
        {errors.autoDescription && <span className="error">{errors.autoDescription}</span>}

        <button type="submit">Invia</button>
      </form>

    </>
  )
}

export default App
