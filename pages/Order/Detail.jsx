import LayoutMain from "../../layouts/LayoutMain";
import HeadingMain from "../../components/HeadingMain";
import Breadcrumb from "../../components/Breadcrumb";
const Detail = () => {
    return (
        <>
            <title>Chi tiết đơn hàng</title>
            <LayoutMain>
                <div className="page-content">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-12">
                                <div className="page-title-box d-sm-flex align-items-center justify-content-between">
                                    {/*<!-- HeadingMain -->*/}
                                    <h4 className="mb-sm-0">
                                        <HeadingMain>
                                            Chi tiết đơn hàng
                                        </HeadingMain>
                                    </h4>
                                    {/*<!-- ucBreadcrumb -->*/}
                                    <Breadcrumb />
                                </div>
                            </div>
                        </div>

                        <div className="row justify-content-center">
                            <div className="col-xxl-9">
                                <div className="card">
                                    <div className="form-box">
                                        <div className="card-body border-bottom border-bottom-dashed p-4">
                                            <div className="row">
                                                <div className="col-lg-4">
                                                    <div className="profile-user mx-auto mb-3">
                                                        <input id="profile-img-file-input" type="file" className="profile-img-file-input" />
                                                        <label htmlFor="profile-img-file-input" className="d-block" tabIndex={0}>
                                                            <span
                                                                className="overflow-hidden border border-dashed d-flex align-items-start justify-content-center rounded"
                                                                style={{ width: '250px' }}
                                                            >
                                                                <img
                                                                    src="/assets/images/invoice.jpg"
                                                                    className="card-logo user-profile-image img-fluid"
                                                                    alt="logo"
                                                                />
                                                            </span>
                                                        </label>
                                                    </div>
                                                </div>
                                                <div className="col-lg-4 ms-auto">
                                                    <div className="mb-2">
                                                        <label># Số hóa đơn</label>
                                                        <input
                                                            type="text"
                                                            className="form-control bg-light border-0"
                                                            placeholder="Số hóa đơn"
                                                        />
                                                    </div>
                                                    <div className="mb-2">
                                                        <label>
                                                            <i className="ri-user-3-line"></i> Mã khách hàng
                                                        </label>
                                                        <input
                                                            type="text"
                                                            className="form-control bg-light border-0"
                                                            placeholder="Mã khách hàng"
                                                        />
                                                    </div>
                                                    <div className="mb-2">
                                                        <label>
                                                            <i className="ri-user-voice-line"></i> Mã nhân viên phụ trách
                                                        </label>
                                                        <input
                                                            type="text"
                                                            className="form-control bg-light border-0"
                                                            placeholder="Nhân viên phụ trách"
                                                        />
                                                    </div>
                                                    <div className="mb-2">
                                                        <label>
                                                            <i className="ri-functions"></i> Tổng tiền
                                                        </label>
                                                        <input
                                                            type="text"
                                                            className="form-control bg-light border-0"
                                                            placeholder="$0.00"
                                                        />
                                                    </div>
                                                    <div className="mb-2">
                                                        <label>
                                                            <i className="ri-shield-flash-line"></i> Trạng thái đơn hàng
                                                        </label>
                                                        <input
                                                            type="email"
                                                            className="form-control bg-light border-0"
                                                            placeholder="Trạng thái"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="card-body p-4">
                                            <div className="row g-3">
                                                <div className="col-lg-3 col-sm-6">
                                                    <label>
                                                        <i className="ri-checkbox-line me-2 fs-5 text-success"></i>
                                                        <span>Ngày đặt hàng</span>
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control bg-light border-0"
                                                        value="15/12/2024 06:30:40"
                                                    />
                                                </div>
                                                <div className="col-lg-3 col-sm-6">
                                                    <label>
                                                        <i className="ri-checkbox-blank-line me-2 fs-5 text-mute"></i>
                                                        <span>Ngày thanh toán</span>
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control bg-light border-0"
                                                        value="15/12/2024 06:30:40"
                                                    />
                                                </div>
                                                <div className="col-lg-3 col-sm-6">
                                                    <label>
                                                        <i className="ri-checkbox-blank-line me-2 fs-5 text-mute"></i>
                                                        <span>Ngày giao hàng</span>
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control bg-light border-0"
                                                        value="15/12/2024 06:30:40"
                                                    />
                                                </div>
                                                <div className="col-lg-3 col-sm-6">
                                                    <label>
                                                        <i className="ri-close-circle-fill me-2 fs-5 text-danger"></i>
                                                        <span>Ngày hủy đơn</span>
                                                    </label>
                                                    <input
                                                        type="text"
                                                        className="form-control bg-light border-0"
                                                        value="15/12/2024 06:30:40"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="card-body p-4 border-top border-top-dashed">
                                            <div className="row">
                                                <div className="col-sm-6">
                                                    <div>
                                                        <label className="text-muted text-uppercase fw-semibold">
                                                            Thông tin khách hàng
                                                        </label>
                                                    </div>
                                                    <div className="mb-2">
                                                        <input
                                                            type="text"
                                                            className="form-control bg-light border-0"
                                                            placeholder="Họ tên khách"
                                                        />
                                                    </div>
                                                    <div className="mb-2">
                                                        <input
                                                            type="text"
                                                            className="form-control bg-light border-0"
                                                            placeholder="Email khách"
                                                        />
                                                    </div>
                                                    <div className="mb-2">
                                                        <input
                                                            type="text"
                                                            className="form-control bg-light border-0"
                                                            placeholder="Phái"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-sm-6">
                                                    <div>
                                                        <label className="text-muted text-uppercase fw-semibold">
                                                            Thông tin giao hàng
                                                        </label>
                                                    </div>
                                                    <div className="mb-2">
                                                        <input
                                                            type="text"
                                                            className="form-control bg-light border-0"
                                                            placeholder="SĐT 01"
                                                        />
                                                    </div>
                                                    <div className="mb-2">
                                                        <input
                                                            type="text"
                                                            className="form-control bg-light border-0"
                                                            placeholder="SĐT 02"
                                                        />
                                                    </div>
                                                    <div className="mb-2">
                                                        <input
                                                            type="text"
                                                            className="form-control bg-light border-0"
                                                            placeholder="Địa chỉ"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="card-body p-4">
                                            <label>Danh sách sản phẩm</label>
                                            <div className="table-responsive border">
                                                <table className="invoice-table table table-borderless table-nowrap mb-0">
                                                    <thead className="align-middle">
                                                        <tr className="bg-primary text-light">
                                                            <th scope="col" className="text-center" style={{ width: '50px' }}>
                                                                STT
                                                            </th>
                                                            <th scope="col" className="text-center" style={{ width: '80px' }}>
                                                                Hình ảnh
                                                            </th>
                                                            <th scope="col" className="text-center">
                                                                Tên sản phẩm
                                                            </th>
                                                            <th scope="col" className="text-center" style={{ width: '80px' }}>
                                                                Số lượng
                                                            </th>
                                                            <th scope="col" className="text-center" style={{ width: '160px' }}>
                                                                Đơn giá
                                                            </th>
                                                            <th scope="col" className="text-center" style={{ width: '160px' }}>
                                                                Thành tiền
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody id="newlink">
                                                        <tr>
                                                            <td className="text-center">1</td>
                                                            <td className="text-center">
                                                                <div className="avatar-md bg-light rounded p-1 m-auto">
                                                                    <img
                                                                        src="/assets/images/products/img-1.png"
                                                                        alt=""
                                                                        className="img-fluid d-block"
                                                                    />
                                                                </div>
                                                            </td>
                                                            <td className="text-start">
                                                                <input
                                                                    type="text"
                                                                    className="form-control bg-light border-0"
                                                                    placeholder="Tên sản phẩm"
                                                                />
                                                            </td>
                                                            <td className="text-center">
                                                                <input
                                                                    type="text"
                                                                    className="form-control bg-light border-0 text-center"
                                                                />
                                                            </td>
                                                            <td className="text-end">
                                                                <input
                                                                    type="text"
                                                                    className="form-control product-price bg-light border-0 text-end"
                                                                />
                                                            </td>
                                                            <td className="text-end">
                                                                <input
                                                                    type="text"
                                                                    className="form-control product-price bg-light border-0 text-end"
                                                                />
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="text-center">2</td>
                                                            <td className="text-center">
                                                                <div className="avatar-md bg-light rounded p-1 m-auto">
                                                                    <img
                                                                        src="/assets/images/products/img-2.png"
                                                                        alt=""
                                                                        className="img-fluid d-block"
                                                                    />
                                                                </div>
                                                            </td>
                                                            <td className="text-start">
                                                                <input
                                                                    type="text"
                                                                    className="form-control bg-light border-0"
                                                                    placeholder="Tên sản phẩm"
                                                                />
                                                            </td>
                                                            <td className="text-center">
                                                                <input
                                                                    type="text"
                                                                    className="form-control bg-light border-0 text-center"
                                                                />
                                                            </td>
                                                            <td className="text-end">
                                                                <input
                                                                    type="text"
                                                                    className="form-control product-price bg-light border-0 text-end"
                                                                />
                                                            </td>
                                                            <td className="text-end">
                                                                <input
                                                                    type="text"
                                                                    className="form-control product-price bg-light border-0 text-end"
                                                                />
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td className="text-center">3</td>
                                                            <td className="text-center">
                                                                <div className="avatar-md bg-light rounded p-1 m-auto">
                                                                    <img
                                                                        src="/assets/images/products/img-3.png"
                                                                        alt=""
                                                                        className="img-fluid d-block"
                                                                    />
                                                                </div>
                                                            </td>
                                                            <td className="text-start">
                                                                <input
                                                                    type="text"
                                                                    className="form-control bg-light border-0"
                                                                    placeholder="Tên sản phẩm"
                                                                />
                                                            </td>
                                                            <td className="text-center">
                                                                <input
                                                                    type="text"
                                                                    className="form-control bg-light border-0 text-center"
                                                                />
                                                            </td>
                                                            <td className="text-end">
                                                                <input
                                                                    type="text"
                                                                    className="form-control product-price bg-light border-0 text-end"
                                                                />
                                                            </td>
                                                            <td className="text-end">
                                                                <input
                                                                    type="text"
                                                                    className="form-control product-price bg-light border-0 text-end"
                                                                />
                                                            </td>
                                                        </tr>
                                                        <tr className="bg-primary-subtle">
                                                            <td colSpan={5}></td>
                                                            <td>
                                                                <input
                                                                    type="text"
                                                                    className="form-control bg-primary text-light border-0 text-end"
                                                                    placeholder="$0.00"
                                                                    value="$123.456"
                                                                />
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </div>
                                            <div className="mt-4">
                                                <label
                                                    htmlFor="exampleFormControlTextarea1"
                                                    className="form-label text-muted text-uppercase fw-semibold"
                                                >
                                                    GHI CHÚ:
                                                </label>
                                                <textarea
                                                    className="form-control alert alert-warning"
                                                    placeholder="Ghi chú"
                                                    rows={1}
                                                    required
                                                >
                                                    Vui lòng giao hàng trong giờ hành chính
                                                </textarea>
                                            </div>
                                            <div className="hstack gap-2 justify-content-end d-print-none mt-4">
                                                <a href="javascript:void(0);" className="btn btn-primary">
                                                    <i className="ri-printer-line align-bottom me-1"></i>In đơn hàng
                                                </a>
                                                <a href="javascript:void(0);" className="btn btn-danger">
                                                    <i className="ri-arrow-go-back-line"></i> Về trang trước
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </LayoutMain>
        </>
    );
};

export default Detail;