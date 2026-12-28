import { NotFoundMessage } from "@/components/not-found-message";
import { en } from "@/dictionaries/en";
import { vi } from "@/dictionaries/vi";

export default function NotFound() {
  return <NotFoundMessage messages={{ en: en.notFound, vi: vi.notFound }} />;
}
