import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import type { ChangeEvent, ReactNode } from 'react';
import { Link } from 'react-router';
import SearchIcon from '../../icons/SearchIcon';
import ProfileIcon from '../../icons/ProfileIcon';
import MarketLogo from '../../icons/MarketLogo';
import { setSearch } from '../../features/search/search';



export default function Header({ children }: { children: ReactNode }) {

  const { user } = useAppSelector((s) => s.user);
  const search = useAppSelector((s) => s.search.search);
  const dispatch = useAppDispatch();
  
  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearch(e.target.value));
  };

  return (
    <>
   
    <header>
      {/* <Link to='/' >
        
      </Link> */}

  
       
      <div>
        <input type="text" placeholder='search...'  value={search} onChange={handleSearchChange}/>
        <SearchIcon />
      </div>
      {user && <div>
        <Link to={'/me'}><ProfileIcon /></Link>
        <h2>{user?.email}</h2>
      </div>
      }
      {children}
   </header>  </>
  )
}
