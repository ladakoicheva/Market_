import UserProfile from './pages/UserProfile/UserProfile';
import { BrowserRouter, Routes, Route } from 'react-router';
import Loader from './components/Loader/Loader';
import Header from './components/Header/Header';
import { useAppSelector } from './redux/hooks';
import CategProductPage from './pages/CategProductPage/CategProductPage';
import AddProductPage from './pages/AddProductPage/AddProductPage';
import Auth from './redux/user/Auth';
import Page404 from './pages/NotFoundPage/NotFoundPage';
import MyProductsPage from './pages/MyProductsPage/MyProductsPage';
import AllProductPage from './pages/AllProductPage/AllProductPage';
import SyncCateg from './redux/product/SyncCateg';
import History from './pages/History/History';
import HistoryItemPage from './pages/HistoryItemPage/HistoryItemPage';
import ProductItemPage from './pages/ProductItemPage/ProductItemPage';
import AdminPage from './pages/AdminPage/AdminPage';
import Modal from './components/RegisterDialog';
import {SocketComponent} from './socket/SocketComponent'
import { MessageScrollerDemo } from './components/Сhat/Chat';



function App() {


  
  const { isLoadingApp } = useAppSelector((s) => s.user);
  const {isOpen}= useAppSelector((s)=>s.complaints)

  return (
    <BrowserRouter>
      {isLoadingApp && <Loader />}
        <Auth />
      <SyncCateg />
      
      {isOpen && <MessageScrollerDemo  />}

      
        <Header>
         <Modal/>
        </Header>
      
       
      <Routes>
        <Route path='/products/:categ' element={<CategProductPage />} />
        <Route path='/productItem/:id' element={<ProductItemPage/> } />
        <Route path='/' element={ <AllProductPage/>} />
        <Route path='*' element={<Page404/>}/>
        <Route path='/myProducts' element={<MyProductsPage/>  } />
        <Route path='/add' element={<AddProductPage />} />
        <Route path='/history' element={<History />} />
        <Route path='/history/:id' element={<HistoryItemPage />} />
        <Route path='/me' element={<UserProfile />} />
        <Route path='/admin' element={<AdminPage/>}></Route>
        <Route path='/admin/:id' element={<AdminPage/>}></Route>
      </Routes>
      
      <SocketComponent />
      
    </BrowserRouter>
  );
}

export default App;