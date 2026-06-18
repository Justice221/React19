import { useEffect, useState } from 'react'

const UseHook = () => {
    const [pokemon, setPokemon] = useState(null)
    useEffect(() => {
        const fetchPokemon = async () => {
            try {
                const res = await fetch("https://pokeapi.co/api/v2/pokemon/ditto")
                const data = await res.json()
                setPokemon(data.name)
            } catch (e) {
                console.error(e)
                setPokemon(null)
            }
        }
        fetchPokemon()
    }, [])

    return (
        <div>
            <h1>{pokemon}</h1>
        </div>
    )
}

export default UseHook
