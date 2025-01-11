import React, { useEffect, useRef, useState } from "react";

import { Link, useNavigate, useParams } from "react-router-dom";
import Button from "../../../common/button";

import ActiveIcon from "../../../assets/images/icons/iconAction.svg";
import AddItem from "../../../assets/images/icons/addItem.svg";
import Search from "../../../assets/images/icons/SearchIcon.svg";
import shorting from "../../../assets/images/icons/shorting.svg";
import Headbar from "../../../common/headBar";
import Edit from "../../../assets/images/Dealer/EditIcon.svg";
import clearFilter from "../../../assets/images/icons/Clear-Filter-Icon-White.svg";
import Grid from "../../../common/grid";
import Input from "../../../common/input";
import view from "../../../assets/images/eye.png";
import edit from "../../../assets/images/edit-text.png";
import Select from "../../../common/select";
import DataTable from "react-data-table-component";
import Loader from "../../../assets/images/Loader.gif";
import Cross from "../../../assets/images/Cross.png";
import {
  editCompanyList,
  getCompanyPriceList,
  getCategoryList,
  getCompanyPriceBookById,
  getTermList,
  getCovrageList,
} from "../../../services/priceBookService";
import { useFormik } from "formik";
import * as Yup from "yup";
import { RotateLoader } from "react-spinners";
import { editDealerPriceBook } from "../../../services/dealerServices";
import Modal from "../../../common/model";
import Card from "../../../common/card";
import { MultiSelect } from "react-multi-select-component";
import InActiveButton from "../../../common/inActiveButton";
import SingleView from "../../../common/singleView";

function CompanyPriceBook() {
  const [isDisapprovedOpen, setIsDisapprovedOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState(null);
  const [companyPriceList, setCompanyPriceList] = useState([]);
  const [categoryList, setCategoryList] = useState([]);
  const [loading1, setLoading1] = useState(false);
  const [selected, setSelected] = useState([]);
  const [coverageTypes, setCoverageTypes] = useState([]);
  const navigate = useNavigate();
  const [data, setData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dropdownRef = useRef(null);
  const [termList, setTermList] = useState([]);
  //  options={pricetype}
  // OptionName="Price Type"
  // color="text-Black-Russian opacity-50"
  // className="!text-[14px] !bg-white"
  // value={formik.values.pricetype}
  const { priceBookId } = useParams();
  console.log(priceBookId)

  useEffect(() => {
    formik.setFieldValue('name',priceBookId)
    getPriceBookListData(priceBookId);
    getCategoryListData();
    window.scrollTo(0, 0);
    getTermListData();
    getCovrageListData();
  }, []);



  const getCovrageListData = async () => {
    try {
      const res = await getCovrageList();
      console.log(res);
      setCoverageTypes(
        res.result.value.map((item) => ({
          label: item.label,
          value: item.value,
        }))
      );
    } catch (error) {
      console.error("Error fetching category list:", error);
    }
  };

  const getPriceBookListData = async (id='') => {
    try {
      let data = {
        ...formik.values,
      };
      if (id != '') {
        data.name = id; 
      }
      closeDisapproved();
      setLoading(true);
      const res = await getCompanyPriceList(data);
      if (res.code != 200) {
        setError(res.message);
        setLoading(false);
      } else {
        setLoading(false);
        setError("");
      }
      console.log(res);
      setCompanyPriceList(res.result);
    } catch (error) {
      setLoading(false);
      console.error("Error fetching category list:", error);
    } finally {
      setLoading(false);
    }
  };

  const getCategoryListData = async () => {
    try {
      const res = await getCategoryList();
      let arr = [];
      res?.result?.length > 0 &&
        res?.result?.map((item) => {
          arr.push({ label: item.name, value: item.name });
        });

      setCategoryList(arr);
    } catch (error) {
      console.error("Error fetching category list:", error);
    }
  };

  const handleStatusChange = async (row, newStatus) => {
    // console.log(row);
    try {
      setCompanyPriceList((prevDealerPriceBook) => {
        return prevDealerPriceBook.map((category) => {
          if (category._id === row._id) {
            return {
              ...category,
              status: newStatus === "active" ? true : false,
            };
          }
          return category;
        });
      });

      const result = await editCompanyList(row._id, {
        status: newStatus === "active" ? true : false,
        priceCatId: row?.category?._id,
      });

      console.log(result);
    } catch (error) {
      console.error("Error in handleStatusChange:", error);
    }
  };

  const truncateText = (text, maxLength) => {
    return text.length > maxLength
      ? `${text.substring(0, maxLength)}...`
      : text;
  };

  const calculateDropdownPosition = (index) => {
    const isCloseToBottom = companyPriceList.length - index <= 10000;
    return isCloseToBottom ? "bottom-[1rem]" : "top-[1rem]";
  };
  const totalCost =
    data.frontingFee +
    data.reserveFutureFee +
    data.reinsuranceFee +
    data.adminFee;

  const formattedCost = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(totalCost);
  const status = [
    { label: "Active", value: "true" },
    { label: "Inactive", value: "false" },
  ];

  const pricetype = [
    { label: "Regular Pricing", value: "Regular Pricing" },
    { label: "Flat Pricing", value: "Flat Pricing" },
    { label: "Quantity Pricing", value: "Quantity Pricing" },
  ];

  const getCompanyPriceBook = (id) => {
    getcompanyPriceBookData(id);
  };
  const getcompanyPriceBookData = async (id) => {
    try {
      setLoading1(true);
      const result = await getCompanyPriceBookById(id);
      console.log(result.result);
      setData(result.result);
      setSelectedAction(null);
      setLoading1(false);
    } catch (error) {
      console.error(error);
      setLoading1(false);
    }
  };

  const paginationOptions = {
    rowsPerPageText: "Rows per page:",
    rangeSeparatorText: "of",
  };

  const columns = [
    {
      name: "Serial #",
      selector: (row, index) => index + 1,
      sortable: true,
      minWidth: "auto",
      maxWidth: "90px",
    },
    {
      name: (
        <div>
          Price <br />
          Type{" "}
        </div>
      ),
      selector: (row) => row.priceType,
      sortable: true,
      minWidth: "auto",
      maxWidth: "300px",
    },
    {
      name: "Category",
      selector: (row) => row.category.name,
      sortable: true,
      minWidth: "auto",
      maxWidth: "300px",
    },
    {
      name: (
        <div>
          Product <br /> SKU
        </div>
      ),
      selector: (row) => row.name,
      sortable: true,
    },
    {
      name: (<div>
        Product <br /> Name
      </div>),
      selector: (row) => row.pName,
      sortable: true,
      minWidth: "auto",
      maxWidth: "300px",
    },
    {
      name: " Term",
      selector: (row) => {
        const months = row?.term;
        if (months) {
          const years = (months / 12);
          return `${years} ${years == 1 ? 'Year' : 'Years'} `;
        }
        return "N/A";
      },
      sortable: true,
      minWidth: "auto",
      maxWidth: "100px",
    },
    {
      name: "Cost",
      selector: (row) => {
        const totalCost =
          row.frontingFee +
          row.reserveFutureFee +
          row.reinsuranceFee +
          row.adminFee;
        const formattedCost = new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        }).format(totalCost);

        return formattedCost;
      },
      sortable: true,
      minWidth: "auto",
      maxWidth: "170px",
    },
    {
      name: "Status",
      selector: (row) => row.status,
      sortable: true,
      cell: (row) => (
        <div className="relative">
          <div
            className={` ${row.status === true ? "bg-[#6BD133]" : "bg-[#FF4747]"
              } absolute h-3 w-3 rounded-full top-[33%] ml-[8px]`}
          ></div>
          <select
            value={row.status === true ? "active" : "inactive"}
            disabled={row.category.status === false ? true : false}
            onChange={(e) => handleStatusChange(row, e.target.value)}
            className="text-[12px] border border-gray-300 text-[#727378] pl-[20px] py-2 pr-1 font-semibold rounded-xl"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      ),
    },
    {
      name: "Action",
      right: true,
      reorder: true,
      minWidth: "auto",
      maxWidth: "90px",
      cell: (row, index) => {
        return (
          <div className="relative">
            <div
              onClick={() =>
                setSelectedAction(
                  selectedAction === row._id ? null : row._id
                )
              }
            >
              <img
                src={ActiveIcon}
                className="cursor-pointer	w-[35px]"
                alt="Active Icon"
              />
            </div>
            {selectedAction === row._id && (
              <SingleView
                ref={dropdownRef}
                className={`absolute z-[2] w-[80px] drop-shadow-5xl -right-3 mt-2 py-1 border rounded-lg shadow-md ${calculateDropdownPosition(
                  index
                )}`}
              >
                <div
                  onClick={() => navigate(`/editCompanyPriceBook/${row._id}`)}
                  className="text-left cursor-pointer flex py-1 px-2"
                >
                  <div
                    style={{
                      maskImage: `url(${edit})`,
                      WebkitMaskImage: `url(${edit})`,
                      maskRepeat: "no-repeat",
                      WebkitMaskRepeat: "no-repeat",
                      maskPosition: "center",
                      WebkitMaskPosition: "center",
                      maskSize: "contain",
                      WebkitMaskSize: "contain",
                    }}
                    className="self-center singleViews mr-2 h-4 w-4 "
                  />
                  {/* <img src={edit} className="w-4 h-4 mr-2" />  */}
                  Edit
                </div>
                <hr />
                <div
                  onClick={() => openView(row._id)}
                  className="text-left cursor-pointer flex  py-1 px-2"
                >
                  <div
                    style={{
                      maskImage: `url(${view})`,
                      WebkitMaskImage: `url(${view})`,
                      maskRepeat: "no-repeat",
                      WebkitMaskRepeat: "no-repeat",
                      maskPosition: "center",
                      WebkitMaskPosition: "center",
                      maskSize: "contain",
                      WebkitMaskSize: "contain",
                    }}
                    className="self-center singleViews mr-2 h-4 w-4 "
                  />
                  {/* <img src={view} className="w-4 h-4 mr-2" />  */}
                  View
                </div>
              </SingleView>
            )}
          </div>
        );
      },
    },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setSelectedAction(null);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const handleSelectChange1 = (name, value) => {
    formik.setFieldValue(name, value.map((item) => item.value))
  };

  const CustomNoDataComponent = () => (
    <Card className="text-center my-5">
      <p>No records found.</p>
    </Card>
  );
  const [isViewOpen, setIsViewOpen] = useState(false);

  const closeView = () => {
    setIsViewOpen(false);
    setLoading(false);
  };

  const getTermListData = async () => {
    try {
      const res = await getTermList();
      console.log(res);
      setTermList(
        res.result.terms.map((item) => ({
          label: item.terms + " Months",
          value: item.terms,
        }))
      );
    } catch (error) {
      console.error("Error fetching category list:", error);
    }
  };

  const openView = async (id) => {
    try {
      setLoading(true);
      getCompanyPriceBook(id);
      setIsViewOpen(true);
    } catch (error) {
      console.error("Error loading data:", error);
      setLoading(false);
    }
  };

  const formatOrderValue = (orderValue) => {
    if (Math.abs(orderValue) >= 1e6) {
      return (orderValue / 1e6).toFixed(2) + "M";
    } else {
      return orderValue.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
    }
  };
  const closeDisapproved = () => {
    setIsDisapprovedOpen(false);
  };
  const openDisapproved = () => {
    setIsDisapprovedOpen(true);
  };

  const handleFilterIconClick = () => {
    formik.resetForm();
    setSelected([])
    formik.values = {
      name: "",
      status: "",
      category: "",
      priceType: "",
      term: "",
      coverageType: "",
      range: "",
    };
    console.log(formik.values);
    getPriceBookListData();
  };

  const formik = useFormik({
    initialValues: {
      name: "",
      status: "",
      pName: "",
      category: "",
      priceType: "",
      term: "",
      range: "",
      coverageType: "",
    },

    validationSchema: Yup.object({
      name: Yup.string(),
      status: Yup.boolean(),
      category: Yup.string(),
      priceType: Yup.string(),
      coverageType: Yup.array(),
      term: Yup.string(),
      range: Yup.string(),
    }),

    onSubmit: (values) => {
      console.log("Form submitted with values:", values);
      getPriceBookListData(values);
    },
  });

  const coverage = [
    { label: "Breakdown", value: "Breakdown" },
    { label: "Accidental", value: "Accidental" },
    { label: "Breakdown & Accidental", value: "Breakdown & Accidental" },
  ];



  return (
    <>
      <div className="mb-8 ml-3">
        <Headbar />

        <div className="flex mt-2">
          <div className="pl-3">
            <p className="font-bold text-[36px] leading-9	mb-[3px]">
              Company Price Book
            </p>
            <ul className="flex self-center">
              <li className="text-sm font-Regular">
                <Link to={"/"}>Home </Link> /{" "}
              </li>
              <li className="text-sm font-semibold ml-1 pt-[1px]">
                {" "}
                Company Price Book{" "}
              </li>
            </ul>
          </div>
        </div>
        <InActiveButton className=" flex self-center mb-3 rounded-xl ml-auto border-[1px] border-Light-Grey">
          <Link
            to={"/addCompanyPriceBook"}
            className="flex"
          >
            <div
              style={{
                maskImage: `url(${AddItem})`,
                WebkitMaskImage: `url(${AddItem})`,
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
                maskPosition: "center",
                WebkitMaskPosition: "center",
                maskSize: "contain",
                WebkitMaskSize: "contain",
              }}
              className="self-center pr-1 py-1 h-4 w-4"
            />
            {/* <img src={AddItem} className="self-center" alt="AddItem" />{" "} */}
            <span className=" ml-2 text-[14px] font-Regular ">

              Add Company Price Book{" "}
            </span>{" "}
          </Link>
        </InActiveButton>

        <Card className="bg-white border-[1px] border-Light-Grey rounded-xl">
          <form onSubmit={formik.handleSubmit}>
            <Grid className="!px-[26px] !pt-[14px] !pb-0">
              <div className="col-span-3 self-center">
                <p className="text-xl font-semibold">Product Price List</p>
              </div>
              <div className="col-span-9">
                <div className="bg-grayf9 rounded-[30px] p-3 border-[1px] border-Light-Grey">
                  <Grid className="!grid-cols-9">
                    <div className="col-span-2 self-center">
                      <Input
                        name="name"
                        type="text"
                        placeholder="Product SKU"
                        className="!text-[14px] !bg-White-Smoke"
                        className1="!text-[13px] !pt-1 placeholder-opacity-50 !pb-1 placeholder-Black-Russian !bg-[white]"
                        label=""
                        value={formik.values.name}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                    </div>

                    <div className="col-span-2 self-center">
                      <Select
                        name="category"
                        label=""
                        options={categoryList}
                        OptionName="Category"
                        color="text-Black-Russian opacity-50"
                        className1="!pt-1 !pb-1 !text-[13px] !bg-[white]"
                        className="!text-[14px]  !bg-White-Smoke"
                        value={formik.values.category}
                        onChange={formik.setFieldValue}
                      />
                    </div>
                    <div className="col-span-2 self-center">
                      <Select
                        name="status"
                        label=""
                        options={status}
                        OptionName="Status"
                        color="text-Black-Russian opacity-50"
                        className1="!pt-1 !pb-1 !text-[13px] !bg-[white]"
                        className="!text-[14px] !bg-White-Smoke"
                        value={formik.values.status}
                        onChange={formik.setFieldValue}
                      />
                    </div>
                    <div className="col-span-3 self-center flex justify-center">
                      <Button type="submit" className='!p-2'>
                        <img
                          src={Search}
                          className="cursor-pointer	mx-auto "
                          alt="Search"
                        />
                      </Button>
                      <InActiveButton
                        type="button"
                        className=" mr-3"
                        onClick={() => {
                          handleFilterIconClick();
                        }}
                      >
                        <div
                          style={{
                            maskImage: `url(${clearFilter})`,
                            WebkitMaskImage: `url(${clearFilter})`,
                            maskRepeat: "no-repeat",
                            WebkitMaskRepeat: "no-repeat",
                            maskPosition: "center",
                            WebkitMaskPosition: "center",
                            maskSize: "contain",
                            WebkitMaskSize: "contain",
                          }}
                          className="self-center pr-1 py-1 h-4 w-4 cursor-pointer mx-auto"
                        />
                      </InActiveButton>
                      <Button
                        className="!text-[13px]"
                        onClick={() => openDisapproved()}
                      >
                        Advance Search
                      </Button>
                    </div>
                  </Grid>
                </div>
              </div>
            </Grid>
          </form>
          <div className="relative mb-5">
            {loading ? (
              <div className=" h-[400px] w-full flex py-5">
                <div className="self-center mx-auto">
                  <RotateLoader color="#333" />
                </div>
              </div>
            ) : (
              <DataTable
                draggableColumns={false}
                columns={columns}
                sortIcon={
                  <>
                    {" "}
                    <div
                      style={{
                        maskImage: `url(${shorting})`,
                        WebkitMaskImage: `url(${shorting})`,
                        maskRepeat: "no-repeat",
                        WebkitMaskRepeat: "no-repeat",
                        maskPosition: "center",
                        WebkitMaskPosition: "center",
                        maskSize: "contain",
                        WebkitMaskSize: "contain",
                      }}
                      className="ml-2 tabless"
                    />
                    {/* <img src={shorting} className="ml-2" alt="shorting" /> */}
                  </>
                }
                data={companyPriceList}
                pagination
                paginationPerPage={10}
                paginationComponentOptions={paginationOptions}
                paginationRowsPerPageOptions={[10, 20, 50, 100]}
                noDataComponent={<CustomNoDataComponent />}
              />
            )}
          </div>

          <Modal isOpen={isViewOpen} onClose={closeView}>
            <Button
              onClick={closeView}
              className="absolute right-[-13px] top-0 h-[80px] w-[80px] !p-[19px] mt-[-9px] !rounded-full !bg-Granite-Gray"
            >
              <img
                src={Cross}
                className="w-full h-full text-black rounded-full p-0"
              />
            </Button>
            <Button
              onClick={() => {
                navigate(`/editCompanyPriceBook/${data._id}`);
              }}
              className="absolute left-[-13px] top-0 h-[80px] w-[80px] !p-[19px] !bg-gradient-to-t !from-Granite-Gray !to-[#575757] mt-[-9px] !rounded-full"
            >
              <img
                src={Edit}
                className="w-full h-full text-black rounded-full p-0"
              />
            </Button>
            {loading1 ? (
              <>
                <div className=" h-[400px] w-full flex py-5">
                  <div className="self-center mx-auto">
                    <RotateLoader color="#333" />
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="py-3">
                  <p className="text-center text-3xl font-semibold ">
                    View Company Price Book
                  </p>
                  <Grid className="mt-5 px-6 max-h-[70vh] overflow-y-scroll">
                    <div className="col-span-4">
                      <p className="text-lg font-semibold">
                        Product Category
                      </p>
                      <p className="text-base font-bold">
                        {" "}
                        {data?.category?.name}
                      </p>
                    </div>
                    <div className="col-span-4">
                      <p className="text-lg font-semibold">
                        Product SKU
                      </p>
                      <p className="text-base font-bold">
                        {" "}
                        {data.name}
                      </p>
                    </div>
                    <div className="col-span-4">
                      <p className="text-lg font-semibold">
                        Product Name
                      </p>
                      <p className="text-base font-bold">
                        {" "}
                        {data.pName}
                      </p>
                    </div>
                    <div className="col-span-12">
                      <p className="text-lg font-semibold">
                        Description
                      </p>
                      <p className="text-base font-bold">
                        {" "}
                        {data.description}
                      </p>
                    </div>
                    <div className="col-span-4">
                      <p className="text-lg font-semibold">
                        Price Type
                      </p>
                      <p className="text-base font-bold">
                        {" "}
                        {data.priceType}
                      </p>
                    </div>

                    <div className="col-span-4">
                      <p className="text-lg font-semibold">
                        Term
                      </p>
                      <p className="text-base font-bold">
                        {" "}
                        {data.term} Months
                      </p>
                    </div>
                    <div className="col-span-4">
                      <p className="text-lg font-semibold">
                        Fronting fee
                      </p>
                      <p className="text-base font-bold">
                        $
                        {data?.frontingFee === undefined
                          ? parseInt(0).toLocaleString(2)
                          : formatOrderValue(data?.frontingFee ?? parseInt(0))}
                      </p>
                    </div>
                    <div className="col-span-4">
                      <p className="text-lg font-semibold">
                        Re-insurance fee
                      </p>
                      <p className="text-base font-bold">
                        $
                        {data?.reinsuranceFee === undefined
                          ? parseInt(0).toLocaleString(2)
                          : formatOrderValue(
                            data?.reinsuranceFee ?? parseInt(0)
                          )}{" "}
                      </p>
                    </div>
                    <div className="col-span-6">
                      <p className="text-lg font-semibold">
                        Reserve for future claims
                      </p>
                      <p className="text-base font-bold">
                        $
                        {data?.reserveFutureFee === undefined
                          ? parseInt(0).toLocaleString(2)
                          : formatOrderValue(
                            data?.reserveFutureFee ?? parseInt(0)
                          )}{" "}
                      </p>
                    </div>
                    <div className="col-span-4">
                      <p className="text-lg font-semibold">
                        Administration fee
                      </p>
                      <p className="text-base font-bold">
                        $
                        {data?.adminFee === undefined
                          ? parseInt(0).toLocaleString(2)
                          : formatOrderValue(
                            data?.adminFee ?? parseInt(0)
                          )}{" "}
                      </p>
                    </div>
                    <div className="col-span-4">
                      <p className="text-lg font-semibold">
                        Wholesale Cost
                      </p>
                      <p className="text-base font-bold">
                        {formattedCost === undefined
                          ? parseInt(0).toLocaleString(2)
                          : formatOrderValue(formattedCost ?? parseInt(0))}
                      </p>
                    </div>
                    <div className="col-span-4">
                      <p className="text-lg font-semibold">
                        Status
                      </p>
                      <p className="text-base font-bold">
                        {" "}
                        {data.status === true ? "Active" : "Inactive"}
                      </p>
                    </div>

                    {data.priceType == "Flat Pricing" && (
                      <>
                        <div className="col-span-4">
                          <p className="text-lg font-semibold">
                            Start Range
                          </p>
                          <p className="text-base font-bold">
                            $
                            {data?.rangeStart === undefined
                              ? parseInt(0).toLocaleString(2)
                              : formatOrderValue(
                                data?.rangeStart ?? parseInt(0)
                              )}
                          </p>
                        </div>
                        <div className="col-span-4">
                          <p className="text-lg font-semibold">
                            End Range
                          </p>
                          <p className="text-base font-bold">
                            {" "}
                            $
                            {data?.rangeEnd === undefined
                              ? parseInt(0).toLocaleString(2)
                              : formatOrderValue(data?.rangeEnd ?? parseInt(0))}
                          </p>
                        </div>
                      </>
                    )}
                    <div className="col-span-12">
                      <p className="text-lg font-semibold">
                        Coverage Type
                      </p>
                      <p className="text-base font-bold">
                        {" "}
                        {data.optionDropdown && data.optionDropdown.length > 0 ? (

                          <ol className="flex flex-wrap">
                            {data.optionDropdown.map((label, index) => (
                              <li className="font-semibold list-disc mx-[19px]" key={index}>{label.label}</li>
                            ))}
                          </ol>
                        ) : (
                          "No coverage types available"
                        )}
                      </p>
                    </div>
                    {data.priceType == "Quantity Pricing" && (
                      <>
                        <div className="col-span-12">
                          <table className="w-full border text-center">
                            <tr className="border staticTable">
                              <th colSpan={"2"}>Quantity Pricing List </th>
                            </tr>
                            <tr className="border staticTable">
                              <th className="w-[50%]">Name</th>
                              <th>Max Quantity</th>
                            </tr>
                            {data.quantityPriceDetail.length !== 0 &&
                              data.quantityPriceDetail.map((item, index) => (
                                <tr key={index} className="border">
                                  <td>{item.name}</td>
                                  <td>{item.quantity}</td>
                                </tr>
                              ))}
                          </table>
                        </div>
                      </>
                    )}
                  </Grid>
                </div>
              </>
            )}
          </Modal>

          <Modal isOpen={isDisapprovedOpen} onClose={closeDisapproved}>
            <Button
              onClick={closeDisapproved}
              className="absolute right-[-13px] top-0 h-[80px] w-[80px] !p-[19px] mt-[-9px] !rounded-full !bg-Granite-Gray"
            >
              <img
                src={Cross}
                className="w-full h-full text-black rounded-full p-0"
              />
            </Button>
            <form onSubmit={formik.handleSubmit}>
              <div className="py-3">
                <p className="text-center text-3xl font-semibold ">
                  Advance Search
                </p>
                <Grid className="mt-5 px-6">
                  <div className="col-span-6">
                    <Input
                      type="text"
                      name="name"
                      className="!bg-white"
                      label="Product SKU"
                      placeholder=""
                      value={formik.values.name}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  </div>
                  <div className="col-span-6">
                    <Input
                      type="text"
                      name="pName"
                      className="!bg-white"
                      label="Product Name"
                      placeholder=""
                      value={formik.values.pName}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                    />
                  </div>
                  <div className="col-span-6">
                    <Select
                      type="text"
                      name="category"
                      options={categoryList}
                      OptionName="Category"
                      className="!bg-white"
                      label="Category"
                      placeholder=""
                      value={formik.values.category}
                      onChange={formik.setFieldValue}
                      onBlur={formik.handleBlur}
                    />
                  </div>
                  <div className="col-span-6">
                    <Select
                      name="priceType"
                      label="Price Type"
                      options={pricetype}
                      OptionName="Price Type"
                      color="text-Black-Russian opacity-50"
                      className="!text-[14px] !bg-white"
                      value={formik.values.priceType}
                      onChange={formik.setFieldValue}
                    />
                  </div>

                  <div className="col-span-6">
                    <Select
                      name="term"
                      label="Term"
                      options={termList}
                      OptionName="Term"
                      color="text-Black-Russian opacity-50"
                      className="!text-[14px] !bg-white"
                      value={formik.values.term}
                      onChange={formik.setFieldValue}
                    />
                  </div>

                  {formik.values.priceType == "Flat Pricing" && (
                    <div className="col-span-6">
                      <Input
                        type="text"
                        name="range"
                        className="!bg-white"
                        label="Product Price Range"
                        placeholder=""
                        value={formik.values.range}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                    </div>
                  )}
                  <div className="col-span-6">
                    <div className="relative">
                      <label
                        htmlFor="coverageType"
                        className="absolute text-base font-Regular text-[#5D6E66] leading-6 duration-300 transform origin-[0] top-1 bg-white left-2 px-1 -translate-y-4 scale-75"
                      >
                        Coverage Type
                      </label>
                      <div className="block w-full text-base font-semibold bg-transparent rounded-lg border border-gray-300">
                        <MultiSelect
                          label="Coverage Type"
                          name="coverageType"
                          placeholder=""
                          className={`SearchSelect css-b62m3t-container red !border-[0px] p-[0.425rem] `}
                          styles={{
                            chips: (provided) => ({
                              ...provided,
                              backgroundColor:
                                "#f0ad4e",
                              color: "white",
                            }),
                            searchBox: (provided) => ({
                              ...provided,
                              backgroundColor:
                                "#f7f7f7",
                              border:
                                "1px solid #ddd",
                              cursor: "pointer",
                            }),
                            option: (provided, state) => ({
                              ...provided,
                              backgroundColor: state.isSelected
                                ? "#f0ad4e"
                                : "white",
                              color: state.isSelected ? "white" : "black",
                              "&:hover": {
                                backgroundColor:
                                  "#f0ad4e",
                                color: "white",
                              },
                            }),
                          }}
                          onChange={(value) => {
                            setSelected(value);
                            handleSelectChange1("coverageType", value);
                          }}
                          options={coverageTypes}
                          value={selected}
                          onBlur={formik.handleBlur}
                          error={
                            formik.touched.coverageType &&
                            formik.errors.coverageType
                          }
                        />
                      </div>
                      {formik.touched.coverageType &&
                        formik.errors.coverageType && (
                          <div className="text-red-500 text-sm pl-2 pt-2">
                            {formik.errors.coverageType}
                          </div>
                        )}
                    </div>
                  </div>
                  <div className="col-span-6">
                    <Select
                      name="status"
                      label="Status"
                      options={status}
                      OptionName="Status"
                      color="text-Black-Russian opacity-50"
                      // className1="!pt-1 !pb-1 !text-[13px] !bg-[white]"
                      className="!text-[14px] !bg-white"
                      value={formik.values.status}
                      onChange={formik.setFieldValue}
                    />
                  </div>
                  <div className="col-span-12">
                    <Button type="submit" className={"w-full"}>
                      Search
                    </Button>
                  </div>
                </Grid>
              </div>
            </form>
          </Modal>
        </Card>
      </div>
    </>
  );
}

export default CompanyPriceBook;
