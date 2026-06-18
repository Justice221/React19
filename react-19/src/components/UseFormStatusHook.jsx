
import { useActionState, useOptimistic } from 'react'
import { updateNameInDB } from './updateApi'
import { useFormStatus } from 'react-dom'

const UseFormStatusHook = () => {

    const [state, actionFunction, isPending] = useActionState(
        updateName,
        {
            error: null,
            name: JSON.parse(localStorage.getItem("name")) || "No Name"
        }
    )

    const [optimisticName, setOptimisticName] = useOptimistic(state.name)

    async function updateName(prevState, formData) {
        setOptimisticName(formData.get("name"))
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
            <p>Current User: <span>{optimisticName}</span></p>
            {/* {isPending && <p style={{ color: "red" }}>Updating...</p>} */}
            <form action={actionFunction}>
                <input
                    type='text'
                    name='name'
                    required
                    placeholder='Enter Name'
                />
                <MyButton type='submit'>Update</MyButton>
            </form>
            {!isPending && state.error && <p style={{ color: "red" }}>{state.error}</p>}
        </div>
    )
}

function MyButton({ children, ...rest }) {
    const obj = useFormStatus()
    console.log(obj)
    return <button {...rest}>{children}</button>
}
export default UseFormStatusHook
