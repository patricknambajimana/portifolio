import { ChevronDown } from "lucide-react";
import DeleteButton from "../DeleteButton";

type EditItemProps = {
  id: number;
  title: string;
  note: string;
  remove: (form: FormData) => Promise<void>;
  children: React.ReactNode;
};

/** A row that opens to show its edit form. */
export default function EditItem({ id, title, note, remove, children }: EditItemProps) {
  return (
    <li>
      <details className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl py-4 [&::-webkit-details-marker]:hidden">
          <span className="min-w-0">
            <span className="block break-words font-bold">{title}</span>
            <span className="block text-sm text-muted">{note}</span>
          </span>
          <ChevronDown size={20} aria-hidden="true" className="shrink-0 text-muted group-open:rotate-180" />
        </summary>
        <div className="pb-6 pt-2">
          {children}
          <form action={remove} className="mt-5 border-t border-line pt-4">
            <input type="hidden" name="id" value={id} />
            <DeleteButton what={title} />
          </form>
        </div>
      </details>
    </li>
  );
}
