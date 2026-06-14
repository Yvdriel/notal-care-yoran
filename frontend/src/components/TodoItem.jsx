import { Trash2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="group flex items-start gap-3 py-3">
      <Checkbox
        checked={todo.done}
        onCheckedChange={() => onToggle(todo)}
        aria-label={todo.done ? "Mark as not done" : "Mark as done"}
        className="mt-0.5"
      />

      <div className="min-w-0 flex-1">
        <p className={cn("text-sm wrap-break-word", todo.done && "text-muted-foreground line-through")}>
          {todo.title}
        </p>
        {todo.description && (
          <p className="mt-0.5 text-sm wrap-break-word text-muted-foreground">{todo.description}</p>
        )}
      </div>

      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Delete todo"
            className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 mr-2"
          >
            <Trash2Icon />
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this todo?</AlertDialogTitle>
            <AlertDialogDescription>“{todo.title}” will be removed for good.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={() => onDelete(todo)}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </li>
  );
}
