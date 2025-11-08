import { Button , buttonVariants} from "@/components/ui/button";
import prisma from "@/lib/db";

const page = async()=>{
  const user  = await prisma.user.findMany() ; 
  return (
    <Button variant={"mayank"}>{user[0].name}+{user[0].email}</Button>
  );
}

export default page ; 