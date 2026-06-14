import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { useTodos } from "@/hooks/useTodos";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import TodoItem from "@/components/TodoItem";

export default function TodoApp() {
  const { todos, loading, error, reload, create, toggle, remove } = useTodos();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setFormError("Give the todo a title.");
      return;
    }

    setSubmitting(true);
    setFormError(null);
    try {
      await create({ title: trimmed, description: description.trim() || null });
      setTitle("");
      setDescription("");
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-svh items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        <h1 className="font-display text-2xl font-semibold tracking-tight">
          Todos
        </h1>

        <Card>
          <CardContent>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-3"
              noValidate
            >
              <Input
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="What needs doing?"
                aria-invalid={formError ? true : undefined}
                autoComplete="off"
                autoFocus
                className="h-9"
              />
              <Textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Add a note (optional)"
                rows={2}
              />
              {formError && (
                <p className="text-xs text-destructive">{formError}</p>
              )}
              <Button
                type="submit"
                size="lg"
                disabled={submitting}
                className="self-end"
              >
                <PlusIcon />
                Create
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            {loading ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                Loading…
              </p>
            ) : error ? (
              <div className="flex flex-col items-center gap-3 py-6 text-center">
                <p className="text-sm text-muted-foreground">{error}</p>
                <Button variant="outline" size="sm" onClick={reload}>
                  Try again
                </Button>
              </div>
            ) : todos.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No todos yet — add one above.
              </p>
            ) : (
              <ul className="divide-y divide-border/70 max-h-90 overflow-y-scroll">
                {todos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggle}
                    onDelete={remove}
                  />
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
