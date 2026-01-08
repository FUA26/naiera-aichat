import { Button } from "@workspace/ui/components/button";
import { MathDemo } from "../components/MathDemo";

export default function Page() {
  return (
    <div className="flex flex-col items-center justify-center min-h-svh py-8">
      <div className="flex flex-col items-center justify-center gap-4 mb-8">
        <h1 className="text-2xl font-bold">Backoffice App</h1>
        <Button size="sm">Button</Button>
      </div>
      <MathDemo />
    </div>
  );
}
