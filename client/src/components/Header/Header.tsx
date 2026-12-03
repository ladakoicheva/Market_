import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import style from './Header.module.css'
import type { ChangeEvent, ReactNode } from 'react';
import { Link } from 'react-router';
import {  User} from 'lucide-react';
import { setSearch } from '../../features/search/search';
import { Input } from '../ui/input';
import { Search } from "lucide-react";
import Logo from '../ui/logo';



export default function Header({ children }: { children: ReactNode }) {

  const { user } = useAppSelector((s) => s.user);
  const search = useAppSelector((s) => s.search.search);
  const dispatch = useAppDispatch();
  
  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearch(e.target.value));
  };

  return (

    <header className={style.header}>
      <Logo/>

        <div className={style.searchBar}>
          <Input
            value={search}
            type='text'
            placeholder='search...'
            onChange={handleSearchChange}
          />
        <div className={style.searchIcon}><Search style={{color:'black'}}/></div>
      </div>
      <div className={style.userPanel}>
          {user &&
         
            <Link to={'/me'} className={style.userPanelItem}>
              <User />
              <h2>{user?.email}</h2>
            </Link>
        
        }
           {children}
      </div>
      
     
   </header>  
  )
}
