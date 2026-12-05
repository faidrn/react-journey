import { useState, useRef } from 'react'
import { searchMovies } from '../services/movies'

export function useMovies ({ search }) {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const previousSearch = useRef(search) // guardamos la búsqueda anterior para evitar llamadas innecesarias a la API

  const getMovies = async () => {
    if (search === previousSearch.current) return // si la búsqueda es la misma que la anterior, no hacemos nada

    try {
      setLoading(true)
      setError(null)  
      previousSearch.current = search // actualizamos la búsqueda anterior con la nueva búsqueda
      const newMovies = await searchMovies({ search })
      setMovies(newMovies)

    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
   }


  return { movies, getMovies, loading }
}