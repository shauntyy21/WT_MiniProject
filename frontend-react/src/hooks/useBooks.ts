import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Book, CreateBookInput, UpdateBookInput } from '../api/books'
import { createBook, deleteBook, listBooks, updateBook } from '../api/books'

type State = {
  status: 'idle' | 'loading' | 'error'
  data: Book[]
  error?: string
}

export function useBooks() {
  const [state, setState] = useState<State>({ status: 'idle', data: [] })

  const refresh = useCallback(async () => {
    setState((s) => ({ status: 'loading', data: s.data }))
    try {
      const data = await listBooks()
      setState({ status: 'idle', data, error: undefined })
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Failed to load books'
      setState((s) => ({ status: 'error', data: s.data, error: message }))
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const add = useCallback(async (input: CreateBookInput) => {
    await createBook(input)
    await refresh()
  }, [refresh])

  const remove = useCallback(async (id: string) => {
    await deleteBook(id)
    await refresh()
  }, [refresh])

  const update = useCallback(async (id: string, input: UpdateBookInput) => {
    await updateBook(id, input)
    await refresh()
  }, [refresh])

  return useMemo(
    () => ({
      ...state,
      refresh,
      add,
      remove,
      update,
    }),
    [state, refresh, add, remove, update],
  )
}

