import  { useEffect } from 'react'
import { authorizeUserData } from './userSlice'
import { useAppDispatch, useAppSelector} from '../../redux/hooks'


export default function Auth() {
const {user} = useAppSelector((s)=>s.user)
  const dispatch = useAppDispatch();


  useEffect(() => {
   
    dispatch(authorizeUserData())
  },[user?.id])
  return null
}
