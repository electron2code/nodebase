import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const Page = () => {
  const error = true;
  return (
    <div>
      <h1 className={cn("text-3xl font-bold", { "text-red-500": error })}>
        Welcome to the Home Page
      </h1>

      <Button variant="outline">Click Me</Button>
    </div>
  )
}

export default Page