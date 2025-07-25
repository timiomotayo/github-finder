import Spinner from "../layout/Spinner";
import UserItem from "../users/UserItem";
import { useGithub } from "../../context/github/GithubContext";

function UserResults() {

  const { users, loading } = useGithub();

  if (!loading) {
    return (
      <div className="grid grid-cols-1 gap-8 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2">
        {users?.map((user) => {
          return <UserItem user={user} key={user.id}/>
        })}
      </div>
    )
  } else {
    return <Spinner />
  }

}
export default UserResults