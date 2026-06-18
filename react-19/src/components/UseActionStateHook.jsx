import { useActionState } from 'react'
import { updateNameInDB } from './updateApi'

const UseActionStateHook = () => {

  const [state, actionFunction, isPending] = useActionState(
    updateName,
    {
      error: null,
      name: JSON.parse(localStorage.getItem("name")) || "No Name"
    }
  )


  async function updateName(prevState, formData) {
    try {
      const newName = await updateNameInDB(formData.get("name"))
      return { ...state, name: newName, error: null }
    } catch (error) {
      console.error(error.message)
      return { ...state, error: error.message, name: prevState.name }
    }
  }


  return (
    <div>
      <p>Current User: <span>{state.name}</span></p>
      {isPending && <p style={{ color: "red" }}>Updating...</p>}
      <form action={actionFunction}>
        <input
          type='text'
          name='name'
          required
          placeholder='Enter Name'
        />
        <button type='submit'>Update</button>
      </form>
      {!isPending && state.error && <p style={{ color: "red" }}>{state.error}</p>}
    </div>
  )
}

export default UseActionStateHook
