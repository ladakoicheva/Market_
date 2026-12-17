import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import type { ChangeEvent, ReactNode } from 'react';
import { Link } from 'react-router';
import {  User} from 'lucide-react';
import { setSearch } from '../../redux/search/search';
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

    <header className="flex items-center justify-between bg-foreground p-2">
      <Logo/>

        <div className="relative m-3 flex flex-1 items-center gap-2">
        <Input
            className='placeholder:text-white text-white'
            value={search}
            type='text'
            placeholder='search...'
            onChange={handleSearchChange}
          />
        <div className="absolute left-0.5"><Search/></div>
      </div>
      <div className="flex items-center gap-2">
          {user &&
         
            <Link to={'/me'} className="flex gap-1.5 rounded-xl p-1 transition-colors hover:bg-neutral-700">
              <User />
              <h2>{user?.email}</h2>
            </Link>
        
        }
           {children}
      </div>
      
     
   </header>  
  )
}
