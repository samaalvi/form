import { useEffect, useState } from "react";
import Card from "../ui/card";
import toast, { Toaster } from "react-hot-toast";
import { Trash } from "lucide-react";

export default function UserLists() {
  const [users, setUsers] = useState([]);
  const [deleteusers, setDelete] = useState({
    loading: false,
    error: "",
  });
  async function deleteUser(id) {
    try {
      setDelete({ loading: true, error: "" });
      await fetch(`https://689ce1a8ce755fe697875381.mockapi.io/profile/${id}`, {
        method: "DELETE",
      });
      toast.success("Successfully Deleted!");
      window.location.reload();
    } catch (error) {
      toast.error("Failed To Edit");
      setDeleteRequest({ loading: false, error: error.message });
    }
  }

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
    <div className="flex  flex-wrap   gap-10 justify-center my-10 items-center">
      {users.map((user) => {
        return (
          <div
            className="relative   bg-purple-400 w-[230px] p-2 h-[100px] rounded"
            key={user.id}
          >
            <button
              disabled={deleteusers.loading}
              onClick={() => {
                deleteUser(user.id);
              }}
              className="-top-4 -right-3 absolute"
            >
              <Trash className="text-purple-950 bg-red-200 w-[30px] h-[30px] p-1 rounded-[50%]" />
            </button>
            <Card key={user.id} name={user.name} email={user.email} />
          </div>
        );
      })}
      <Toaster position="top-left" />
    </div>
  );
}
