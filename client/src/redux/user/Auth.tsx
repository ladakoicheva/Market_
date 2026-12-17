import  { useEffect } from 'react'
import { authorizeUserData } from './userSlice'
import { useAppDispatch } from '../../redux/hooks'


export default function Auth() {
  const dispatch = useAppDispatch();


  useEffect(() => {
    dispatch(authorizeUserData())
  },[])
  return null
}
