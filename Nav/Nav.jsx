import { NavLink } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

const Nav = () => {
    const location = useLocation();
    const isDropdownOpen = (paths) => {
        return paths.some((path) => location.pathname.startsWith(path));
    };

    return (
        <>
            <div className="app-menu navbar-menu">
                {/* MENU LOGO */}
                <div className="navbar-brand-box">
                    {/* Dark Logo*/}
                    <NavLink to="/" className="logo logo-dark">
                        <span className="logo-sm">
                            <img src="/assets/images/logo-sm.png" alt="" height="22" />
                        </span>
                        <span className="logo-lg">
                            <img src="/assets/images/logo-dark.png" alt="" height="35" />
                        </span>
                    </NavLink>
                    {/* Light Logo*/}
                    <NavLink to="/" className="logo logo-light">
                        <span className="logo-sm">
                            <img src="/assets/images/logo-sm.png" alt="" height="22" />
                        </span>
                        <span className="logo-lg">
                            <img src="/assets/images/logo-light.png" alt="" height="35" />
                        </span>
                    </NavLink>

                    <button type="button" className="btn btn-sm p-0 fs-20 header-item float-end btn-vertical-sm-hover" id="vertical-hover">
                        <i className="ri-record-circle-line"></i>
                    </button>
                </div>

                {/* MENU LIST */}
                <div id="scrollbar">
                    <div className="container-fluid">

                        <div id="two-column-menu">
                        </div>
                        <ul className="navbar-nav" id="navbar-nav">
                            <li className="menu-title"><span>DASHBOARDS</span></li>

                            {/* Index */}
                            <li className="nav-item">
                                <NavLink to="/" className="nav-link menu-link">
                                    <i className="ri-home-4-line"></i>
                                    <span>Dashboards</span>
                                </NavLink>
                            </li>

                            <li className="menu-title"><span>AUTHENCATION</span></li>

                            {/* Account */}
                            <li className="nav-item">
                                <a className="nav-link menu-link"
                                    href="#group2"
                                    data-bs-toggle="collapse"
                                    aria-expanded={isDropdownOpen(['/account-category', '/account-list', '/account-detail'])}
                                >
                                    <i className="ri-account-circle-line"></i>
                                    <span>Tài khoản</span>
                                </a>
                                <div className={`collapse menu-dropdown ${isDropdownOpen(['/account-category', '/account-list', '/account-detail']) ? 'show' : ''}`}
                                    id="group2">
                                    <ul className="nav nav-sm flex-column">
                                        <li className="nav-item">
                                            <NavLink to="/account-category" className="nav-link">Thể loại tài khoản</NavLink>
                                        </li>
                                        <li className="nav-item">
                                            <NavLink to="/account-list" className="nav-link">Danh sách tài khoản</NavLink>
                                        </li>
                                    </ul>
                                </div>
                            </li>

                            <li className="menu-title"><span>PAGES</span></li>

                            {/* Article */}
                            <li className="nav-item">
                                <a className="nav-link menu-link"
                                    href="#group3"
                                    data-bs-toggle="collapse"
                                    aria-expanded={isDropdownOpen(['/article-category', '/article-list', '/article-detail'])}
                                >
                                    <i className="ri-file-list-3-line"></i>
                                    <span data-key="t-forms">Tin tức</span>
                                </a>
                                <div className={`collapse menu-dropdown ${isDropdownOpen(['/article-category', '/article-list', '/article-detail']) ? 'show' : ''}`}
                                    id="group3">
                                    <ul className="nav nav-sm flex-column">
                                        <li className="nav-item">
                                            <NavLink to="/article-category" className="nav-link">Thể loại tin tức</NavLink>
                                        </li>
                                        <li className="nav-item">
                                            <NavLink to="/article-list" className="nav-link">Danh sách tin tức</NavLink>
                                        </li>
                                    </ul>
                                </div>
                            </li>

                            {/* Gallery */}
                            <li className="nav-item">
                                <a className="nav-link menu-link"
                                    href="#group4"
                                    data-bs-toggle="collapse"
                                    aria-expanded={isDropdownOpen(['/gallery-category', '/gallery-list', '/gallery-detail'])}
                                >
                                    <i className="ri-file-list-3-line"></i>
                                    <span data-key="t-forms">Bộ sưu tập</span>
                                </a>
                                <div className={`collapse menu-dropdown ${isDropdownOpen(['/gallery-category', '/gallery-list', '/gallery-detail']) ? 'show' : ''}`}
                                    id="group4">
                                    <ul className="nav nav-sm flex-column">
                                        <li className="nav-item">
                                            <NavLink to="/gallery-category" className="nav-link">Thể loại bộ sưu tập</NavLink>
                                        </li>
                                        <li className="nav-item">
                                            <NavLink to="/gallery-list" className="nav-link">Danh sách bộ sưu tập</NavLink>
                                        </li>
                                    </ul>
                                </div>
                            </li>

                            {/* Product */}
                            <li className="nav-item">
                                <a className="nav-link menu-link"
                                    href="#group5"
                                    data-bs-toggle="collapse"
                                    aria-expanded={isDropdownOpen(['/product-category', '/product-list', '/product-detail'])}
                                >
                                    <i className="ri-file-list-3-line"></i>
                                    <span data-key="t-forms">Sản phẩm</span>
                                </a>
                                <div className={`collapse menu-dropdown ${isDropdownOpen(['/product-category', '/product-list', '/product-detail']) ? 'show' : ''}`}
                                    id="group5">
                                    <ul className="nav nav-sm flex-column">
                                        <li className="nav-item">
                                            <NavLink to="/product-category" className="nav-link">Thể loại sản phẩm</NavLink>
                                        </li>
                                        <li className="nav-item">
                                            <NavLink to="/product-list" className="nav-link">Danh sách sản phẩm</NavLink>
                                        </li>
                                    </ul>
                                </div>
                            </li>

                            {/* Order */}
                            <li className="nav-item">
                                <NavLink to="/order-list" className="nav-link menu-link">
                                    <i className="ri-file-list-3-line"></i>
                                    <span data-key="t-forms">Đơn hàng</span>
                                </NavLink>
                            </li>

                            {/* Icons */}
                            <li className="nav-item">
                                <NavLink to="/icon-list" className="nav-link menu-link">
                                    <i className="ri-file-list-3-line"></i>
                                    <span data-key="t-forms">Danh sách icon</span>
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                    {/* Sidebar */}
                </div>
                <div className="sidebar-background"></div>
            </div>
            <div className="vertical-overlay"></div>{/* Vertical Overlay*/}
        </>
    );
};

export default Nav;
