import { Spinner } from "./Spinner";

export function PageLoader() {
  return (
    <div className="flex h-full min-h-[240px] w-full items-center justify-center">
      <Spinner size={24} />
    </div>
  );
}
