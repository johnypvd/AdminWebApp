import LayoutMain from "../../layouts/LayoutMain";
import HeadingMain from "../../components/HeadingMain";
import Breadcrumb from "../../components/Breadcrumb";
import MessageBox from "../../components/MessageBox";
const Detail = () => {
    return (
        <>
            <title>Chi tiết sản phẩm</title>
            <LayoutMain>
                <div className="page-content">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-12">
                                <div className="page-title-box d-sm-flex align-items-center justify-content-between">

                                    {/*<!-- HeadingMain -->*/}
                                    <h4 className="mb-sm-0">
                                        <HeadingMain>
                                            Chi tiết sản phẩm
                                        </HeadingMain>
                                    </h4>
                                    {/*<!-- ucBreadcrumb -->*/}
                                    <Breadcrumb />
                                </div>
                            </div>
                        </div>

                        {/*<!-- ContentMain -->*/}

                        <div className="form-box">
                            <div className="row">
                                <div className="col-lg-4">
                                    <div className="card">
                                        <div className="card-header">
                                            <h5 className="card-title mb-0">Thông tin cơ bản</h5>
                                        </div>


                                        <div className="card-body">
                                            <label className="form-label">Thể loại</label>
                                            <select className="form-select">
                                                <option value="" selected>Chọn thể loại</option>
                                                <option value="1">Category 1</option>
                                                <option value="2">Category 2</option>
                                            </select>
                                        </div>


                                        <div className="card-body">
                                            <label className="form-label">Trạng thái</label>
                                            <select className="form-select">
                                                <option value="" selected>Chọn trạng thái</option>
                                                <option value="true">Kích hoạt</option>
                                                <option value="false">Tạm khóa</option>
                                            </select>
                                        </div>


                                        <div className="card-body">
                                            <label className="form-label">Ngày đăng</label>
                                            <input type="text" className="form-control" placeholder="Ngày đăng" />
                                        </div>


                                        <div className="card-body">
                                            <label className="form-label">Người đăng</label>
                                            <input type="text" className="form-control" placeholder="Người đăng" />
                                        </div>


                                        <div className="card-body pb-0 avatar-container">
                                            <label className="form-label">Hình đại diện</label>
                                            <div className="text-center">
                                                <div className="position-relative d-flex justify-content-center border border-dark rounded">
                                                    <div className="position-absolute top-0 start-100 translate-middle">
                                                        <label htmlFor="avatar-file-upload" className="mb-0" data-bs-toggle="tooltip" data-bs-placement="right" title="Upload ảnh đại diện">
                                                            <div className="avatar-xs">
                                                                <div className="avatar-title bg-light border rounded-circle text-muted cursor-pointer">
                                                                    <i className="ri-upload-cloud-2-fill"></i>
                                                                </div>
                                                            </div>
                                                        </label>
                                                        <input className="form-control d-none" value="" id="avatar-file-upload" type="file"
                                                            accept="image/png, image/gif, image/jpeg" />
                                                    </div>
                                                    <div className="avatar-xxl">
                                                        <div className="avatar-title bg-light rounded">
                                                            <img className="avatar-preview avatar-xxl p-2 h-auto" />
                                                        </div>
                                                    </div>

                                                </div>
                                            </div>
                                            <div className="input-group mt-2">
                                                <input type="text" className="form-control avatar-file-url" placeholder="Url hình đại diện" />
                                                <a className="btn btn-icon border bg-light text-danger avatar-remove" href="#">
                                                    <i className="ri-delete-bin-5-line"></i>
                                                </a>
                                            </div>
                                        </div>


                                        <div className="card-body">
                                            <label className="form-label">Bộ sưu tập</label>
                                            <div className="dropzon-container">
                                                <div className="dropzone">
                                                    <div className="fallback">
                                                        <input name="file" type="file" multiple="multiple" />
                                                    </div>
                                                    <div className="dz-message needsclick">
                                                        <div className="mb-3">
                                                            <i className="display-4 text-muted ri-upload-cloud-2-fill"></i>
                                                        </div>

                                                        <h5>Drop files here or click to upload.</h5>
                                                    </div>
                                                </div>
                                                <div className="input-group mt-2">
                                                    <input type="text" className="form-control" placeholder="Url bộ sưu tập" />
                                                    <a className="btn btn-icon border bg-light text-danger" href="#">
                                                        <i className="ri-delete-bin-5-line"></i>
                                                    </a>
                                                </div>
                                                <ul className="list-unstyled mb-0" id="dropzone-preview">
                                                    <li className="mt-2" id="dropzone-preview-list">
                                                        {/*<!-- This is used as the file preview template -->*/}
                                                        <div className="border rounded">
                                                            <div className="d-flex align-items-center p-2">
                                                                <div className="flex-shrink-0 me-3">
                                                                    <div className="avatar-sm bg-light rounded">
                                                                        <img data-dz-thumbnail className="img-fluid rounded d-block" src="/assets/images/new-document.png"
                                                                            alt="Preview" />
                                                                    </div>
                                                                </div>
                                                                <div className="flex-grow-1 text-truncate-one-lines">
                                                                    <div className="pt-1">
                                                                        <h5 className="fs-14 mb-1" data-dz-name>&nbsp;</h5>
                                                                        <p className="fs-13 text-muted mb-0" data-dz-size></p>
                                                                        <strong className="error text-danger" data-dz-errormessage></strong>
                                                                    </div>
                                                                </div>
                                                                <div className="flex-shrink-0 ms-3">
                                                                    <button data-dz-remove className="btn btn-sm btn-danger">Delete</button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </li>
                                                </ul>
                                                {/*<!-- end dropzon-preview -->*/}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-lg-8">
                                    <div className="card">
                                        <div className="card-header">
                                            <h5 className="card-title mb-0">Thông tin chính</h5>
                                        </div>
                                        <div className="card-body">
                                            <div className="mb-3">
                                                <label className="form-label">Tiêu đề</label>
                                                <input type="text" className="form-control" placeholder="Tiêu đề" />
                                            </div>
                                            <div className="mb-3">
                                                <label className="form-label">Mô tả</label>
                                                <textarea className="form-control" placeholder="Mô tả" rows="3"></textarea>
                                            </div>
                                            <div className="mb-3">
                                                <label>Nội dung</label>
                                                <div className="ckeditor-classic"></div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="card">
                                        <div className="card-header">
                                            <h5 className="card-title mb-0">Thông tin khác</h5>
                                        </div>

                                        <div className="card-body">
                                            <div className="row">
                                                <div className="col-lg-3 col-sm-6">
                                                    <div className="mb-3">
                                                        <label className="form-label">Mã số</label>
                                                        <div className="input-group has-validation mb-3">
                                                            <span className="input-group-text">#</span>
                                                            <input type="text" className="form-control" placeholder="Mã số" />
                                                            <div className="invalid-feedback"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-3 col-sm-6">
                                                    <div className="mb-3">
                                                        <label className="form-label">Vị trí</label>
                                                        <div className="input-group has-validation mb-3">
                                                            <span className="input-group-text">
                                                                <i className="ri-arrow-up-down-line"></i>
                                                            </span>
                                                            <select className="form-select">
                                                                <option value="" selected></option>
                                                                <option value="1">01</option>
                                                                <option value="2">02</option>
                                                                <option value="3">03</option>
                                                                <option value="4">04</option>
                                                            </select>
                                                        </div>
                                                        <div className="invalid-feedback"></div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-3 col-sm-6">
                                                    <div className="mb-3">
                                                        <label className="form-label">Lượt xem</label>
                                                        <div className="input-group mb-3">
                                                            <span className="input-group-text">
                                                                <i className="ri-eye-line"></i>
                                                            </span>
                                                            <input type="text" className="form-control" placeholder="lượt xem" />
                                                        </div>
                                                        <div className="invalid-feedback"></div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-3 col-sm-6">
                                                    <div className="mb-3">
                                                        <label className="form-label">Code</label>
                                                        <div className="input-group mb-3">
                                                            <span className="input-group-text">
                                                                <i className="ri-code-line"></i>
                                                            </span>
                                                            <input type="text" className="form-control" placeholder="Code" />
                                                        </div>
                                                        <div className="invalid-feedback"></div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col-lg-3 col-sm-6">
                                                    <div className="mb-3">
                                                        <label className="form-label">Old price</label>
                                                        <div className="input-group has-validation mb-3">
                                                            <span className="input-group-text">
                                                                <i className="ri-money-dollar-circle-line"></i>
                                                            </span>
                                                            <input type="text" className="form-control" placeholder="Old price" />
                                                            <div className="invalid-feedback"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-3 col-sm-6">
                                                    <div className="mb-3">
                                                        <label className="form-label">Price</label>
                                                        <div className="input-group has-validation mb-3">
                                                            <span className="input-group-text">
                                                                <i className="ri-money-dollar-circle-line"></i>
                                                            </span>
                                                            <input type="text" className="form-control" placeholder="Price" />
                                                            <div className="invalid-feedback"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-3 col-sm-6">
                                                    <div className="mb-3">
                                                        <label className="form-label">Số lượng</label>
                                                        <div className="input-group has-validation mb-3">
                                                            <span className="input-group-text">
                                                                <i className="ri-bubble-chart-line"></i>
                                                            </span>
                                                            <input type="text" className="form-control" placeholder="Số lượng" />
                                                            <div className="invalid-feedback"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-3 col-sm-6">
                                                    <div className="mb-3">
                                                        <label className="form-label">Bảo hành</label>
                                                        <div className="input-group has-validation mb-3">
                                                            <span className="input-group-text">
                                                                <i className="ri-shake-hands-line"></i>
                                                            </span>
                                                            <input type="text" className="form-control" placeholder="Bảo hành" />
                                                            <div className="invalid-feedback"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                                {/*<!-- end col -->*/}
                                            </div>
                                            <div className="row">
                                                <div className="col-lg-6">
                                                    <div className="mb-3">
                                                        <label className="form-label">Khuyến mãi</label>
                                                        <div className="input-group mb-3">
                                                            <span className="input-group-text">
                                                                <i className="ri-percent-line"></i>
                                                            </span>
                                                            <input type="text" className="form-control" placeholder="Khuyến mãi" />
                                                        </div>
                                                        <div className="invalid-feedback"></div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="mb-3">
                                                        <label className="form-label">Phụ kiện</label>
                                                        <div className="input-group mb-3">
                                                            <span className="input-group-text">
                                                                <i className="ri-tools-line"></i>
                                                            </span>
                                                            <input type="text" className="form-control" placeholder="Phụ kiện" />
                                                        </div>
                                                        <div className="invalid-feedback"></div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col-lg-12 col-sm-12">
                                                    <div className="mb-3">
                                                        <label className="form-label">Từ khóa liên quan</label>
                                                        <div className="input-group mb-3">
                                                            <span className="input-group-text">
                                                                <i className="ri-price-tag-2-line"></i>
                                                            </span>
                                                            <input type="text" className="form-control" placeholder="Từ khóa 1, Từ khóa 2, ..." />
                                                        </div>
                                                        <div className="invalid-feedback"></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/*<!-- messagebox -->*/}
                                    <MessageBox />

                                    {/*<!-- buttonbox -->*/}
                                    <div className="text-center mb-3">
                                        <button type="submit" className="btn btn-primary w-sm">
                                            <i className="ri-send-plane-line"></i>
                                            Submit
                                        </button>
                                        <button type="button" className="btn btn-outline-primary w-sm">
                                            <i className="ri-arrow-go-back-line"></i>
                                            Back
                                        </button>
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

export default Detail;
