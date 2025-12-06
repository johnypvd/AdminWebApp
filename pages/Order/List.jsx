import LayoutMain from "../../layouts/LayoutMain";
import HeadingMain from "../../components/HeadingMain";
import Breadcrumb from "../../components/Breadcrumb";
const List = () => {
    return (
        <>
            <title>Danh sách đơn hàng</title>
            <LayoutMain>
                <div className="page-content">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-12">
                                <div className="page-title-box d-sm-flex align-items-center justify-content-between">

                                    {/*<!-- HeadingMain -->*/}
                                    <h4 className="mb-sm-0">
                                        <HeadingMain>
                                            Danh sách đơn hàng
                                        </HeadingMain>
                                    </h4>
                                    {/*<!-- HeadingMain./. -->*/}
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
                                                            <th className="text-center">Mã đơn hàng</th>
                                                            <th className="text-left">Thông tin khách hàng</th>
                                                            <th className="text-left">Thông tin đơn hàng</th>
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
                                                            <td className="text-center">01</td>
                                                            <td className="text-center">
                                                                <strong className="text-primary">
                                                                    #1011
                                                                </strong>
                                                            </td>
                                                            <td className="text-left">
                                                                <div className="d-flex align-items-center">
                                                                    <div className="flex-shrink-0 me-3">
                                                                        <div className="avatar-xl bg-light rounded p-1">
                                                                            <img src="/assets/images/invoice.jpg" className="img-fluid d-block" alt="invoice" />
                                                                        </div>
                                                                    </div>
                                                                    <div className="flex-grow-1">
                                                                        <h5 className="fs-14 mb-1">
                                                                            <strong>
                                                                                <i className="ri-account-circle-line"></i>
                                                                                <span className="fw-medium">Matthew Trumb</span>
                                                                            </strong>
                                                                        </h5>
                                                                        <div className="text-muted mb-0">
                                                                            <i className="ri-mail-line"></i>
                                                                            <span className="fw-medium">demo@gmail.com</span>
                                                                        </div>
                                                                        <div className="text-muted mb-0">
                                                                            <i className="ri-phone-line"></i>
                                                                            <span className="fw-medium">0987654321</span>
                                                                        </div>
                                                                        <div className="text-muted mb-0">
                                                                            <i className="ri-map-pin-line"></i>
                                                                            <span className="fw-medium">TDM, Binh Duong</span>
                                                                        </div>
                                                                        <div className="text-muted mb-0">
                                                                            <i className="ri-genderless-line"></i>
                                                                            <span className="fw-medium">Nam/Nữ</span>
                                                                        </div>
                                                                        <div className="text-muted mb-0">
                                                                            <i className="ri-functions"></i>
                                                                            <span className="fw-medium">135,450đ</span>
                                                                        </div>
                                                                        <div className="text-muted mb-0">
                                                                            <i className="ri-shield-flash-line"></i>
                                                                            <span className="badge bg-success-subtle text-success">Đã giao hàng</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="text-center">
                                                                <div className="order-info-box">
                                                                    <div className="input-group input-group-sm">
                                                                        <span className="input-group-text">
                                                                            <i className="ri-checkbox-line me-2 fs-5 text-success"></i>
                                                                            Ngày đặt hàng
                                                                        </span>
                                                                        <span className="input-group-value">
                                                                            15/12/2024 06:30:40
                                                                        </span>
                                                                    </div>
                                                                    <div className="input-group input-group-sm">
                                                                        <span className="input-group-text">
                                                                            <i className="ri-checkbox-blank-line me-2 fs-5 text-mute"></i>
                                                                            Ngày thanh toán
                                                                        </span>
                                                                        <span className="input-group-value">
                                                                            15/12/2024 06:30:40
                                                                        </span>
                                                                    </div>
                                                                    <div className="input-group input-group-sm">
                                                                        <span className="input-group-text">
                                                                            <i className="ri-checkbox-blank-line me-2 fs-5 text-mute"></i>
                                                                            Ngày giao hàng
                                                                        </span>
                                                                        <span className="input-group-value">
                                                                            15/12/2024 06:30:40
                                                                        </span>
                                                                    </div>
                                                                    <div className="input-group input-group-sm">
                                                                        <span className="input-group-text">
                                                                            <i className="ri-close-circle-fill me-2 fs-5 text-danger"></i>
                                                                            Ngày hủy đơn
                                                                        </span>
                                                                        <span className="input-group-value">
                                                                            15/12/2024 06:30:40
                                                                        </span>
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
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <th className="text-center">
                                                                <div className="form-check">
                                                                    <input className="form-check-input" type="checkbox" />
                                                                </div>
                                                            </th>
                                                            <td className="text-center">02</td>
                                                            <td className="text-center">
                                                                <strong className="text-primary">
                                                                    #1012
                                                                </strong>
                                                            </td>
                                                            <td className="text-left">
                                                                <div className="d-flex align-items-center">
                                                                    <div className="flex-shrink-0 me-3">
                                                                        <div className="avatar-xl bg-light rounded p-1">
                                                                            <img src="/assets/images/invoice.jpg" className="img-fluid d-block" alt="invoice" />
                                                                        </div>
                                                                    </div>
                                                                    <div className="flex-grow-1">
                                                                        <h5 className="fs-14 mb-1">
                                                                            <strong>
                                                                                <i className="ri-account-circle-line"></i>
                                                                                <span className="fw-medium">Matthew Trumb</span>
                                                                            </strong>
                                                                        </h5>
                                                                        <div className="text-muted mb-0">
                                                                            <i className="ri-mail-line"></i>
                                                                            <span className="fw-medium">demo@gmail.com</span>
                                                                        </div>
                                                                        <div className="text-muted mb-0">
                                                                            <i className="ri-phone-line"></i>
                                                                            <span className="fw-medium">0987654321</span>
                                                                        </div>
                                                                        <div className="text-muted mb-0">
                                                                            <i className="ri-map-pin-line"></i>
                                                                            <span className="fw-medium">TDM, Binh Duong</span>
                                                                        </div>
                                                                        <div className="text-muted mb-0">
                                                                            <i className="ri-genderless-line"></i>
                                                                            <span className="fw-medium">Nam/Nữ</span>
                                                                        </div>
                                                                        <div className="text-muted mb-0">
                                                                            <i className="ri-bill-line"></i>
                                                                            <span className="fw-medium">135,450đ</span>
                                                                        </div>
                                                                        <div className="text-muted mb-0">
                                                                            <i className="ri-shield-flash-line"></i>
                                                                            <span className="badge bg-success-subtle text-success">Đã giao hàng</span>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </td>
                                                            <td className="text-center">
                                                                <div className="order-info-box">
                                                                    <div className="input-group input-group-sm">
                                                                        <span className="input-group-text">
                                                                            <i className="ri-checkbox-line me-2 fs-5 text-success"></i>
                                                                            Ngày đặt hàng
                                                                        </span>
                                                                        <span className="input-group-value">
                                                                            15/12/2024 06:30:40
                                                                        </span>
                                                                    </div>
                                                                    <div className="input-group input-group-sm">
                                                                        <span className="input-group-text">
                                                                            <i className="ri-checkbox-blank-line me-2 fs-5 text-mute"></i>
                                                                            Ngày thanh toán
                                                                        </span>
                                                                        <span className="input-group-value">
                                                                            15/12/2024 06:30:40
                                                                        </span>
                                                                    </div>
                                                                    <div className="input-group input-group-sm">
                                                                        <span className="input-group-text">
                                                                            <i className="ri-checkbox-blank-line me-2 fs-5 text-mute"></i>
                                                                            Ngày giao hàng
                                                                        </span>
                                                                        <span className="input-group-value">
                                                                            15/12/2024 06:30:40
                                                                        </span>
                                                                    </div>
                                                                    <div className="input-group input-group-sm">
                                                                        <span className="input-group-text">
                                                                            <i className="ri-close-circle-fill me-2 fs-5 text-danger"></i>
                                                                            Ngày hủy đơn
                                                                        </span>
                                                                        <span className="input-group-value">
                                                                            15/12/2024 06:30:40
                                                                        </span>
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
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                    <tfoot className="table-light">
                                                        <tr>
                                                            <td colSpan={6}>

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
