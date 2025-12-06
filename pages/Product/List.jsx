import HeadingMain from "../../components/HeadingMain";
import Breadcrumb from "../../components/Breadcrumb";
import LayoutMain from "../../layouts/LayoutMain";
const List = () => {
    return (
        <>
            <title>Danh sách sản phẩm</title>
            <LayoutMain>
                <div className="page-content">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-12">
                                <div className="page-title-box d-sm-flex align-items-center justify-content-between">

                                    {/*<!-- HeadingMain -->*/}
                                    <h4 className="mb-sm-0">
                                        <HeadingMain>
                                            Danh sách sản phẩm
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
                                    <div className="card-body">
                                        <div className="live-preview">
                                            <div className="table-responsive">
                                                <table className="table align-middle table-nowrap mb-0">
                                                    <thead className="table-light">
                                                        <tr>
                                                            <th className="text-center">
                                                                <div className="form-check">
                                                                    <input className="form-check-input" type="checkbox" />
                                                                </div>
                                                            </th>
                                                            <th className="text-center">STT</th>
                                                            <th className="text-center">Hình đại diện</th>
                                                            <th className="text-left">Thông tin sản phẩm</th>
                                                            <th className="text-center">Số lượng</th>
                                                            <th className="text-center">Giá</th>
                                                            <th className="text-center"><i className="ri-more-2-fill"></i></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        <tr>
                                                            <th className="text-center">
                                                                <div className="form-check">
                                                                    <input className="form-check-input" type="checkbox" />
                                                                </div>
                                                            </th>
                                                            <td className="text-center">
                                                                01
                                                            </td>
                                                            <td className="text-center">
                                                                <img src="/assets/images/blog/img-1.jpg" alt="" className="rounded" width="100" />
                                                            </td>
                                                            <td className="text-left">
                                                                <div className="d-flex flex-column gap-2">
                                                                    <div className="item-category">
                                                                        <a href="#" className="badge text-primary bg-primary-subtle text-uppercase">#CreativeProcess</a>
                                                                    </div>
                                                                    <strong className="text-primary text-wrap text-truncate-two-lines">
                                                                        Mastering the grid one of the world’s leading designer lifestyle brands
                                                                    </strong>
                                                                    <div className="d-flex align-items-center gap-2 flex-wrap">
                                                                        <span className="text-muted"><i className="ri-calendar-event-line me-1"></i>09 July, 2024</span> |
                                                                        <span className="text-muted"><i className="ri-user-3-line me-1"></i>Admin</span> |
                                                                        <span className="text-muted"><i className="ri-eye-line me-1"></i>479</span> |
                                                                        <span className="badge bg-success-subtle text-success">Kích hoạt</span> |
                                                                        <a href="#" className="btn btn-sm btn-primary">
                                                                            <i className="ri-arrow-right-s-fill"></i>
                                                                            Xem chi tiết
                                                                        </a>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="text-center">
                                                                <div className="d-flex flex-column">
                                                                    <div className="text-primary">
                                                                        530
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="text-center">
                                                                <div className="d-flex flex-column">
                                                                    <div className="text-decoration-line-through text-muted">
                                                                        <i className="ri-money-dollar-box-line me-1"></i>
                                                                        749,000
                                                                    </div>
                                                                    <div className="text-primary">
                                                                        <i className="ri-money-dollar-box-line me-1"></i>
                                                                        700,000
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="text-center">
                                                                <div className="dropdown dropdown-action">
                                                                    <a href="#" className="btn btn-soft-primary btn-sm dropdown" data-bs-toggle="dropdown" aria-expanded="false">
                                                                        <i className="ri-more-2-fill"></i>
                                                                    </a>
                                                                    <ul className="dropdown-menu dropdown-menu-end">
                                                                        <li>
                                                                            <a href="#" className="dropdown-item view-item-btn text-primary">
                                                                                <i className="ri-eye-fill fs-16"></i>Xem chi tiết
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="#" className="dropdown-item edit-item-btn text-warning">
                                                                                <i className="ri-edit-fill fs-16"></i>Chỉnh sửa
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="#" className="dropdown-item active-item-btn text-success">
                                                                                <i className="ri-lock-unlock-fill fs-16"></i>Kích hoạt
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="#" className="dropdown-item lock-item-btn text-body-tertiary">
                                                                                <i className="ri-lock-fill fs-16"></i>Tạm khóa
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="#" className="dropdown-item remove-item-btn text-danger">
                                                                                <i className="ri-delete-bin-5-fill fs-16"></i>Xóa bỏ
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <th className="text-center">
                                                                <div className="form-check">
                                                                    <input className="form-check-input" type="checkbox" />
                                                                </div>
                                                            </th>
                                                            <td className="text-center">
                                                                02
                                                            </td>
                                                            <td className="text-center">
                                                                <img src="/assets/images/blog/img-2.jpg" alt="" className="rounded" width="100" />
                                                            </td>
                                                            <td className="text-left">
                                                                <div className="d-flex flex-column gap-2">
                                                                    <div className="item-category">
                                                                        <a href="#" className="badge text-primary bg-primary-subtle text-uppercase">#CreativeProcess</a>
                                                                    </div>
                                                                    <strong className="text-primary text-wrap text-truncate-two-lines">
                                                                        Mastering the grid one of the world’s leading designer lifestyle brands
                                                                    </strong>
                                                                    <div className="d-flex align-items-center gap-2 flex-wrap">
                                                                        <span className="text-muted"><i className="ri-calendar-event-line me-1"></i>09 July, 2024</span> |
                                                                        <span className="text-muted"><i className="ri-user-3-line me-1"></i>Admin</span> |
                                                                        <span className="text-muted"><i className="ri-eye-line me-1"></i>479</span> |
                                                                        <span className="badge bg-warning-subtle text-warning">Tạm khóa</span>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="text-center">
                                                                <div className="d-flex flex-column">
                                                                    <div className="text-primary">
                                                                        530
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="text-center">
                                                                <div className="d-flex flex-column">
                                                                    <div className="text-decoration-line-through text-muted">
                                                                        <i className="ri-money-dollar-box-line me-1"></i>
                                                                        749,000
                                                                    </div>
                                                                    <div className="text-primary">
                                                                        <i className="ri-money-dollar-box-line me-1"></i>
                                                                        700,000
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="text-center">
                                                                <div className="dropdown dropdown-action">
                                                                    <a href="#" className="btn btn-soft-primary btn-sm dropdown" data-bs-toggle="dropdown" aria-expanded="false">
                                                                        <i className="ri-more-2-fill"></i>
                                                                    </a>
                                                                    <ul className="dropdown-menu dropdown-menu-end">
                                                                        <li>
                                                                            <a href="#" className="dropdown-item view-item-btn text-primary">
                                                                                <i className="ri-eye-fill fs-16"></i>Xem chi tiết
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="#" className="dropdown-item edit-item-btn text-warning">
                                                                                <i className="ri-edit-fill fs-16"></i>Chỉnh sửa
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="#" className="dropdown-item active-item-btn text-success">
                                                                                <i className="ri-lock-unlock-fill fs-16"></i>Kích hoạt
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="#" className="dropdown-item lock-item-btn text-body-tertiary">
                                                                                <i className="ri-lock-fill fs-16"></i>Tạm khóa
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="#" className="dropdown-item remove-item-btn text-danger">
                                                                                <i className="ri-delete-bin-5-fill fs-16"></i>Xóa bỏ
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <th className="text-center">
                                                                <div className="form-check">
                                                                    <input className="form-check-input" type="checkbox" />
                                                                </div>
                                                            </th>
                                                            <td className="text-center">
                                                                03
                                                            </td>
                                                            <td className="text-center">
                                                                <img src="/assets/images/blog/img-3.jpg" alt="" className="rounded" width="100" />
                                                            </td>
                                                            <td className="text-left">
                                                                <div className="d-flex flex-column gap-2">
                                                                    <div className="item-category">
                                                                        <a href="#" className="badge text-primary bg-primary-subtle text-uppercase">#CreativeProcess</a>
                                                                    </div>
                                                                    <strong className="text-primary text-wrap text-truncate-two-lines">
                                                                        Mastering the grid one of the world’s leading designer lifestyle brands
                                                                    </strong>
                                                                    <div className="d-flex align-items-center gap-2 flex-wrap">
                                                                        <span className="text-muted"><i className="ri-calendar-event-line me-1"></i>09 July, 2024</span> |
                                                                        <span className="text-muted"><i className="ri-user-3-line me-1"></i>Admin</span> |
                                                                        <span className="text-muted"><i className="ri-eye-line me-1"></i>479</span> |
                                                                        <span className="badge bg-success-subtle text-success">Kích hoạt</span>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="text-center">
                                                                <div className="d-flex flex-column">
                                                                    <div className="text-primary">
                                                                        530
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="text-center">
                                                                <div className="d-flex flex-column">
                                                                    <div className="text-decoration-line-through text-muted">
                                                                        <i className="ri-money-dollar-box-line me-1"></i>
                                                                        749,000
                                                                    </div>
                                                                    <div className="text-primary">
                                                                        <i className="ri-money-dollar-box-line me-1"></i>
                                                                        700,000
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="text-center">
                                                                <div className="dropdown dropdown-action">
                                                                    <a href="#" className="btn btn-soft-primary btn-sm dropdown" data-bs-toggle="dropdown" aria-expanded="false">
                                                                        <i className="ri-more-2-fill"></i>
                                                                    </a>
                                                                    <ul className="dropdown-menu dropdown-menu-end">
                                                                        <li>
                                                                            <a href="#" className="dropdown-item view-item-btn text-primary">
                                                                                <i className="ri-eye-fill fs-16"></i>Xem chi tiết
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="#" className="dropdown-item edit-item-btn text-warning">
                                                                                <i className="ri-edit-fill fs-16"></i>Chỉnh sửa
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="#" className="dropdown-item active-item-btn text-success">
                                                                                <i className="ri-lock-unlock-fill fs-16"></i>Kích hoạt
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="#" className="dropdown-item lock-item-btn text-body-tertiary">
                                                                                <i className="ri-lock-fill fs-16"></i>Tạm khóa
                                                                            </a>
                                                                        </li>
                                                                        <li>
                                                                            <a href="#" className="dropdown-item remove-item-btn text-danger">
                                                                                <i className="ri-delete-bin-5-fill fs-16"></i>Xóa bỏ
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                    <tfoot className="table-light">
                                                        <tr>
                                                            <td colSpan={7}>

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
                                                            </td>
                                                        </tr>
                                                    </tfoot>
                                                </table>
                                            </div>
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
