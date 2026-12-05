import { useState, useRef, useMemo } from 'react'
import { searchMovies } from '../services/movies'

export function useMovies ({ search, sort }) {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const previousSearch = useRef(search) // guardamos la búsqueda anterior para evitar llamadas innecesarias a la API

  const getMovies = useMemo(() => {
    return async ({ search }) => {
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
  }, []) 

   /* const getSortedMovies = () => {

     const sortedMovies = sort
      ? [...movies].sort((a, b) => a.title.localeCompare(b.title)) // ordenamos las películas por título si sort es true
      : movies

      return sortedMovies
   } */

      const sortedMovies = useMemo(() => {
        return sort
          ? [...movies].sort((a, b) => a.title.localeCompare(b.title)) // ordenamos las películas por título si sort es true
          : movies
      }, [movies, sort]) // solo recalculamos sortedMovies si movies o sort cambian


  return { movies: sortedMovies, getMovies, loading }
}