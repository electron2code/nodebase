import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import prisma from "@/lib/db";

const Page = async () => {
  const error = true;

  const users = await prisma.user.findMany();
  return (
    <div>
      <h1 className={cn("text-3xl font-bold", { "text-red-500": error })}>
        Welcome to the Home Page
      </h1>

      <Button variant="outline">Click Me</Button>
      {JSON.stringify(users)}
    </div>
  )
}

export default Page