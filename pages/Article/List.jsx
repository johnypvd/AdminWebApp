import HeadingMain from "../../components/HeadingMain";
import Breadcrumb from "../../components/Breadcrumb";
import LayoutMain from "../../layouts/LayoutMain";
const List = () => {
    return (
        <>
            <title>Danh sách tin tức</title>
            <LayoutMain>
                <div className="page-content">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-12">
                                <div className="page-title-box d-sm-flex align-items-center justify-content-between">
                                    {/*<!-- HeadingMain -->*/}
                                    <h4 className="mb-sm-0">
                                        <HeadingMain>
                                            Danh sách tin tức
                                        </HeadingMain>
                                    </h4>
                                    {/*<!-- ucBreadcrumb -->*/}
                                    <Breadcrumb />
                                </div>
                            </div>
                        </div>

                        {/*<!-- ContentMain -->*/}

                        <div className="row">
                            <div className="col-xl-12">
                                <div className="card">


                                    {/*<!-- ucSearchBar -->*/}
                                    <div className="card-header align-items-center d-flex gap-2">
                                        <div className="flex-shrink-0 d-flex gap-2">
                                            <a href="#" className="btn btn-danger waves-effect waves-light d-none">
                                                <i className="ri-delete-bin-2-line"></i>
                                                Xóa
                                            </a>
                                            <a href="#" className="btn btn-success add-btn waves-effect waves-light">
                                                <i className="ri-add-line align-bottom me-1"></i>
                                                Thêm
                                            </a>
                                        </div>
                                        <div className="d-flex gap-2 flex-grow-1">
                                            <div className="search-box">
                                                <i className="ri-stackshare-line search-icon"></i>
                                                <select className="form-control form-select bg-light border-light">
                                                    <option value="" selected>Category</option>
                                                </select>
                                            </div>
                                            <div className="search-box flex-grow-1">
                                                <i className="ri-search-line search-icon"></i>
                                                <input type="search" className="form-control search bg-light border-light" placeholder="Search..." />
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0 d-flex gap-2">
                                            <a href="#" className="btn btn-primary waves-effect waves-light">
                                                <i className="ri-equalizer-fill me-1 align-bottom"></i>
                                                Filters
                                            </a>
                                            <a href="#" className="btn btn-outline-primary waves-effect waves-light">
                                                <i className="ri-close-circle-fill me-1 align-bottom"></i>
                                                Clear
                                            </a>
                                        </div>
                                    </div>
                                    {/*<!-- ucSearchBar./. -->*/}

                                    <div className="live-preview">
                                        <div className="row gx-4">
                                            <div className="col-xxl-12">
                                                <div className="card border-radius-none mb-1">
                                                    <div className="card-body">
                                                        <div className="row g-4">
                                                            <div className="col-xxl-3 col-lg-5">
                                                                <img src="/assets/images/blog/img-3.jpg" alt="" className="img-fluid rounded w-100 object-fit-cover" />
                                                            </div>
                                                            <div className="col-xxl-9 col-lg-7">
                                                                <div className="d-flex justify-content-between align-items-center gap-2 flex-wrap">
                                                                    <div className="item-category">
                                                                        <a href="#" className="badge text-primary bg-primary-subtle text-uppercase">#CreativeProcess</a>
                                                                    </div>
                                                                    <div className="dropdown dropdown-action">
                                                                        <a href="#" className="btn btn-soft-primary btn-sm dropdown" data-bs-toggle="dropdown" aria-expanded="false">
                                                                            <i className="ri-more-2-fill"></i>
                                                                        </a>
                                                                        <ul className="dropdown-menu dropdown-menu-end">
                                                                            <li>
                                                                                <a href="#" className="dropdown-item view-item-btn text-primary">
                                                                                    <i className="ri-eye-fill fs-16"></i> Xem chi tiết
                                                                                </a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="#" className="dropdown-item edit-item-btn text-warning">
                                                                                    <i className="ri-edit-fill fs-16"></i> Chỉnh sửa
                                                                                </a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="#" className="dropdown-item active-item-btn text-success">
                                                                                    <i className="ri-lock-unlock-fill fs-16"></i> Kích hoạt
                                                                                </a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="#" className="dropdown-item lock-item-btn text-body-tertiary">
                                                                                    <i className="ri-lock-fill fs-16"></i> Tạm khóa
                                                                                </a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="#" className="dropdown-item remove-item-btn text-danger">
                                                                                    <i className="ri-delete-bin-5-fill fs-16"></i> Xóa bỏ
                                                                                </a>
                                                                            </li>
                                                                        </ul>
                                                                    </div>
                                                                </div>
                                                                <a href="pages-blog-overview.html">
                                                                    <h5 className="fs-15 text-primary text-truncate-two-lines fw-semibold">Designing for Purpose: A Mindful Approach</h5>
                                                                </a>
                                                                <div className="d-flex align-items-center gap-2 mb-3 flex-wrap">
                                                                    <span className="text-muted"><i className="ri-calendar-event-line me-1"></i> 09 July, 2024</span> |
                                                                    <span className="text-muted"><i className="ri-user-3-line me-1"></i> Admin</span> |
                                                                    <span className="text-muted"><i className="ri-eye-line me-1"></i> 479</span> |
                                                                    <span className="badge bg-success-subtle text-success">Kích hoạt</span>
                                                                </div>
                                                                <p className="text-muted text-truncate-two-lines">In a world driven by trends, designing with purpose is key to creating meaningful work. Explore techniques to craft with intention and make every design count.</p>
                                                                <div className="view-more">
                                                                    <a href="#" className="btn btn-sm btn-primary">
                                                                        <i className="ri-arrow-right-s-fill"></i>
                                                                        Xem chi tiết
                                                                    </a>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-xxl-12">
                                                <div className="card border-radius-none mb-1">
                                                    <div className="card-body">
                                                        <div className="row g-4">
                                                            <div className="col-xxl-3 col-lg-5">
                                                                <img src="/assets/images/blog/img-4.jpg" alt="" className="img-fluid rounded w-100 object-fit-cover" />
                                                            </div>
                                                            <div className="col-xxl-9 col-lg-7">
                                                                <div className="d-flex justify-content-between align-items-center gap-2 flex-wrap">
                                                                    <div className="item-category">
                                                                        <a href="#" className="badge text-primary bg-primary-subtle text-uppercase">#CreativeProcess</a>
                                                                    </div>
                                                                    <div className="dropdown dropdown-action">
                                                                        <a href="#" className="btn btn-soft-primary btn-sm dropdown" data-bs-toggle="dropdown" aria-expanded="false">
                                                                            <i className="ri-more-2-fill"></i>
                                                                        </a>
                                                                        <ul className="dropdown-menu dropdown-menu-end">
                                                                            <li>
                                                                                <a href="#" className="dropdown-item view-item-btn text-primary">
                                                                                    <i className="ri-eye-fill fs-16"></i> Xem chi tiết
                                                                                </a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="#" className="dropdown-item edit-item-btn text-warning">
                                                                                    <i className="ri-edit-fill fs-16"></i> Chỉnh sửa
                                                                                </a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="#" className="dropdown-item active-item-btn text-success">
                                                                                    <i className="ri-lock-unlock-fill fs-16"></i> Kích hoạt
                                                                                </a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="#" className="dropdown-item lock-item-btn text-body-tertiary">
                                                                                    <i className="ri-lock-fill fs-16"></i> Tạm khóa
                                                                                </a>
                                                                            </li>
                                                                            <li>
                                                                                <a href="#" className="dropdown-item remove-item-btn text-danger">
                                                                                    <i className="ri-delete-bin-5-fill fs-16"></i> Xóa bỏ
                                                                                </a>
                                                                            </li>
                                                                        </ul>
                                                                    </div>
                                                                </div>
                                                                <a href="pages-blog-overview.html">
                                                                    <h5 className="fs-15 text-primary text-truncate-two-lines fw-semibold">Creative Workflow Hacks for Designers</h5>
                                                                </a>
                                                                <div className="d-flex align-items-center gap-2 mb-3 flex-wrap">
                                                                    <span className="text-muted"><i className="ri-calendar-event-line me-1"></i> 09 July, 2024</span> |
                                                                    <span className="text-muted"><i className="ri-user-3-line me-1"></i> Admin</span> |
                                                                    <span className="text-muted"><i className="ri-eye-line me-1"></i> 479</span> |
                                                                    <span className="badge bg-warning-subtle text-warning">Tạm khóa</span>
                                                                </div>
                                                                <p className="text-muted text-truncate-two-lines">Juggling creativity with deadlines can be a challenge. This post covers essential workflow tips and tools to keep your design process efficient and inspired.</p>
                                                                <div className="view-more">
                                                                    <a href="#" className="btn btn-sm btn-primary">
                                                                        <i className="ri-arrow-right-s-fill"></i>
                                                                        Xem chi tiết
                                                                    </a>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-light p-3">

                                            {/*<!-- ucPagination -->*/}
                                            <ul className="pagination pagination-separated justify-content-center mb-0">
                                                <li className="page-item disabled">
                                                    <a href="javascript:void(0);" className="page-link">←</a>
                                                </li>
                                                <li className="page-item active">
                                                    <a href="javascript:void(0);" className="page-link">1</a>
                                                </li>
                                                <li className="page-item">
                                                    <a href="javascript:void(0);" className="page-link">2</a>
                                                </li>
                                                <li className="page-item">
                                                    <a href="javascript:void(0);" className="page-link">3</a>
                                                </li>
                                                <li className="page-item">
                                                    <a href="javascript:void(0);" className="page-link">→</a>
                                                </li>
                                            </ul>
                                            {/*<!-- ucPagination./. -->*/}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/*<!-- ContentMain./. -->*/}

                    </div>
                </div>
            </LayoutMain>
        </>
    );
};

export default List;
