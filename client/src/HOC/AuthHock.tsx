import type React from 'react'
import { useAppSelector } from '../redux/hooks'
import Page404 from '../pages/NotFoundPage/NotFoundPage';

export const AuthHock = (Component: React.FunctionComponent) => (props: any) => {
  const { user,isLoadingApp } = useAppSelector((s) => s.user);
  return (
    
    !user && !isLoadingApp ? <Page404 /> :
      <Component {...props} />
  )
}
