import { useContext } from "react";
import { UsersContext } from "../context/UsersContext";
import { ProductsList } from "../components/ProductsList";

export const Users = () => {
  const context = useContext(UsersContext);

  if (!context) {
    throw new Error("Users deve estar dentro de UsersProvider");
  }

  const { users, setUsers } = context;

  return (
    <div>
      <h1>Usuários</h1>

      <button
        onClick={() =>
          setUsers([
            ...users,
            {
              id: Date.now(),
              name: "Fernando",
              email: "fernando@email.com",
            },
          ])
        }
      >
        Adicionar
      </button>

      {users.map((user) => (
        <p key={user.id}>
          {user.name} — {user.email}
        </p>
      ))}

      <ProductsList />
    </div>
  );
};
