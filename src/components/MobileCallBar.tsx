import { telHref } from "@/lib/site";

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 p-2 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-6xl gap-2">
        <a
          href={telHref()}
          className="flex-1 rounded-md bg-pine px-3 py-3 text-center text-sm font-bold text-white"
        >
          Call
        </a>
        <a
          href="#quote"
          className="flex-1 rounded-md bg-gold px-3 py-3 text-center text-sm font-bold text-pine-deep"
        >
          Free Quote
        </a>
      </div>
    </div>
  );
}
