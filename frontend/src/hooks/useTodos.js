import { useCallback, useEffect, useState } from "react";
import * as api from "@/lib/api";

/**
 * Loads todos once and exposes the create/toggle/delete mutations.
 * Toggle and delete update optimistically and reload from the server on failure.
 */
export function useTodos() {
  /** @type {[import("@/lib/api").Task[], Function]} */
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setTodos(await api.getTasks());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- standard fetch-on-mount
    reload();
  }, [reload]);

  // Waits for the server-assigned id, then appends. Throws so the form can show a 422.
  const create = useCallback(async ({ title, description }) => {
    const created = await api.createTask({ title, description });
    setTodos((prev) => [...prev, created]);
  }, []);

  const toggle = useCallback(
    async (todo) => {
      setTodos((prev) => prev.map((t) => (t.id === todo.id ? { ...t, done: !t.done } : t)));
      try {
        await api.updateTask(todo.id, { done: !todo.done });
      } catch {
        reload();
      }
    },
    [reload],
  );

  const remove = useCallback(
    async (todo) => {
      setTodos((prev) => prev.filter((t) => t.id !== todo.id));
      try {
        await api.deleteTask(todo.id);
      } catch {
        reload();
      }
    },
    [reload],
  );

  return { todos, loading, error, reload, create, toggle, remove };
}
