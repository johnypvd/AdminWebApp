import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
//Main layout
import Home from './pages/Home';
import AccountCategory from './pages/Account/Category';
import AccountDetail from './pages/Account/Detail';
import AccountList from './pages/Account/List';
import ArticleCategory from './pages/Article/Category';
import ArticleDetail from './pages/Article/Detail';
import ArticleList from './pages/Article/List';
import GalleryCategory from './pages/Gallery/Category';
import GalleryList from './pages/Gallery/List';
import GalleryDetail from './pages/Gallery/Detail';
import IconList from './pages/Icon/List';
import OrderList from './pages/Order/List';
import OrderDetail from './pages/Order/Detail';
import ProductCategory from './pages/Product/Category';
import ProductList from './pages/Product/List';
import ProductDetail from './pages/Product/Detail';
//Basic layout
import LockScreen from './pages/Authencation/LockScreen';
import SignIn from './pages/Authencation/SignIn';
import SignedOut from './pages/Authencation/SignedOut';
//Cover layout
import PasswordChange from './pages/Authencation/PasswordChange';
import PasswordReset from './pages/Authencation/PasswordReset';
import SignInSuccess from './pages/Authencation/SignInSuccess';

const App = () => {
    return (
        <Router>
            <Routes>
                {/*Home*/}
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />

                {/*Account*/}
                <Route path="/account-category" element={<AccountCategory />} /> {/* Thể loại tài khoản + thêm mới */}
                <Route path="/account-category/:id" element={<AccountCategory />} /> {/* Thể loại tài khoản + chỉnh sửa */}

                <Route path="/account-list" element={<AccountList />} /> {/* Danh sách tài khoản */}

                <Route path="/account-add" element={<AccountDetail mode="add" />} /> {/* Thêm tài khoản */}
                <Route path="/account-view/:id" element={<AccountDetail mode="view" />} /> {/* Xem tài khoản */}
                <Route path="/account-edit/:id" element={<AccountDetail mode="edit" />} /> {/* Chỉnh sửa tài khoản */}

                {/*Article*/}
                <Route path="/article-category" element={<ArticleCategory />} />
                <Route path="/article-list" element={<ArticleList />} />
                <Route path="/article-detail" element={<ArticleDetail />} />
                {/*Gallery*/}
                <Route path="/gallery-category" element={<GalleryCategory />} />
                <Route path="/gallery-list" element={<GalleryList />} />
                <Route path="/gallery-detail" element={<GalleryDetail />} />
                {/*Icon*/}
                <Route path="/icon-list" element={<IconList />} />
                {/*Order*/}
                <Route path="/order-list" element={<OrderList />} />
                <Route path="/order-detail" element={<OrderDetail />} />
                {/*Product*/}
                <Route path="/product-category" element={<ProductCategory />} />
                <Route path="/product-list" element={<ProductList />} />
                <Route path="/product-detail" element={<ProductDetail />} />
                {/*Authencation-Basic*/}
                <Route path="/lock-screen" element={<LockScreen />} />
                <Route path="/sign-in" element={<SignIn />} />
                <Route path="/signed-out" element={<SignedOut />} />
                {/*Authencation-Cover*/}
                <Route path="/password-change" element={<PasswordChange />} />
                <Route path="/password-reset" element={<PasswordReset />} />
                <Route path="/sign-in-success" element={<SignInSuccess />} />
            </Routes>
        </Router>
    );
};

export default App;
