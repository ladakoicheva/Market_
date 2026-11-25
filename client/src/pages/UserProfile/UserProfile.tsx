import { AuthHock } from "../../hocks/AuthHock";
import { Link } from "react-router";
import { useAppSelector } from "../../redux/hooks";
import { UserRole } from "../../features/user/types";



export function UserProfile() {
  const {user} = useAppSelector((s)=>s.user)
  return (

    <div>
      <div>UserProfile</div>
      <div>{user?.id } </div>
      <div>{user?.role }</div>
    
      <Link to='/myProducts'>my products</Link>
      <br />
      <Link to='/add'>add</Link>
      <br />
      <Link to='/history'>history</Link>
      <br />
      {user?.role === UserRole.ADMIN && <button style={{background:'red'}}><Link to={'/admin'}>ADMIN PANNEL</Link></button>}
 
    </div>
  )
}

export default AuthHock(UserProfile);

