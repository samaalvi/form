import { Ellipsis } from "lucide-react";
import { useActionState, useEffect, useState } from "react";
import { email, flattenError, object, string, ZodError } from "zod";
import toast, { Toaster } from "react-hot-toast";
export default function Edit() {
  const schema = object({
    name: string().min(3),
    email: email(),
  });
  const [users, setUsers] = useState([]);
  const [state, actionF, pending] = useActionState(
    async (state, formData) => {
      try {
        schema.parse(Object.fromEntries(formData));
        const response = await fetch(
          `https://689ce1a8ce755fe697875381.mockapi.io/profile/${formData.get(
            "userId"
          )}`,
          {
            method: "PUT",
            headers: {
              "Content-type": "application/json",
            },
            body: JSON.stringify(Object.fromEntries(formData)),
          }
        );
        if (!response.ok) {
          toast.error("Server error");
          return { action: "error", message: "Server error", errors: [] };
        }

        toast.success("Edited");
        window.location.reload();
        return { action: "success", message: "Edited", errors: [] };
      } catch (error) {
        if (error instanceof ZodError) {
          const errors = Object.values(error.flatten().fieldErrors).flat();
          errors.forEach((err) => toast.error(err));
          return {
            action: "validation-error",
            message: "Validation failed",
            errors,
          };
        }
        return { action: "error", message: "Failed", errors: [] };
      }
    },
    { action: "", message: "", errors: [] }
  );

  useEffect(() => {
    (async () => {
      const response = await fetch(
        "https://689ce1a8ce755fe697875381.mockapi.io/profile"
      );

      const js = await response.json();

      setUsers(js);
    })();
  }, []);

  return (
    <div className="flex justify-center mt-[50px]">
      <form
        action={actionF}
        className="flex w-[300px] flex-col items-center justify-center bg-fuchsia-200 gap-4 py-4 rounded-xl"
      >
        <select name="userId">
          {users.map((user) => {
            return (
              <option key={user.id} value={user.id}>
                {user.name} {user.email}
              </option>
            );
          })}
        </select>
        <input
          type="text"
          className="shadow h-[40px]"
          name="name"
          placeholder="NAME"
        />
        <input
          type="text"
          className="shadow h-[40px]"
          name="email"
          placeholder="EMAIL"
        />
        {state.errors.length > 0 &&
          state.errors.map((error, index) => (
            <p className="text-red-500" key={index}>
              {error}
            </p>
          ))}
        {state.action === "error" && (
          <p className="text-red-500">{state.message}</p>
        )}
        {state.action === "success" && (
          <p className="text-green-500">{state.message}</p>
        )}
        <Toaster position="top-left" />
        <button
          className="bg-fuchsia-300 text-xl w-[160px] h-[40px] rounded-xl"
          disabled={pending}
        >
          {pending ? <Ellipsis /> : "EDIT"}
        </button>
      </form>
    </div>
  );
}
