import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";

const schema = z.object({
  fullName: z.string().nonempty(),
  email: z.email(),
  password: z.string().min(8),
});

type FormData = z.infer<typeof schema>;

export function useSignUpController() {
  const {
    register,
    formState: { errors },
    handleSubmit: hookFormHandleSubmit,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const handleSubmit = hookFormHandleSubmit((data) => {
    console.log("chama a api:", data);
  });

  return { handleSubmit, register, errors };
}
