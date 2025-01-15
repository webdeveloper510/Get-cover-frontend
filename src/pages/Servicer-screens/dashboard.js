import React, { useEffect, useRef, useState } from "react";
import Headbar from "../../common/headBar";
import { Link } from "react-router-dom";
import Grid from "../../common/grid";
import BarChart from "../../common/barChart";
import view from "../../assets/images/eye.png";
import {
  getDashboardForServicer,
  getServicerDashboardList,
} from "../../services/dashboardServices";
import shorting from "../../assets/images/icons/shorting.svg";
import { RotateLoader } from "react-spinners";
import DataTable from "react-data-table-component";
import PdfGenerator from "../pdfViewer";
import ActiveIcon from "../../assets/images/icons/iconAction.svg";
import { getDashboardDetailsforServicerPortal } from "../../services/dealerServices/resellerServices";
import Card from "../../common/card";
import MultiColorView from "../../common/multiColorView";
import SingleView from "../../common/singleView";

function ServicerDashboard() {
  const [loading, setLoading] = useState(false);
  const [dashboardDetail, setDashboardDetails] = useState({});
  const [dealerList, setDealerList] = useState([]);
  const [claimList, setClaimList] = useState([]);
  const [claimAmount, setClaimAmount] = useState([]);
  const [selectedAction, setSelectedAction] = useState(null);
  const dropdownRef = useRef(null);

  const dashboardDetails = async () => {
    try {
      setLoading(true);
      const result = await getDashboardDetailsforServicerPortal();
      console.log(result);
      setDashboardDetails(result.result);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error(error);
    }
  };

  const getDashboardCart = async () => {
    setLoading(true);
    const result = await getDashboardForServicer();

    const claimData = result.claim_result.map((item) => {
      return {
        weekStart: item.weekStart,
        total_orders: item.total_amount,
      };
    });
    setClaimAmount(claimData);
    setLoading(false);
  };

  useEffect(() => {
    getDashboardCart();
    dashboardDetails();
    getDashboardData();
  }, []);

  const getDashboardData = async () => {
    try {
      const result = await getServicerDashboardList();
      console.log(result, "---------------------------------");
      setClaimList(result.result.lastFiveClaims);
      setDealerList(result.result.topFiveDealer);
    } catch (error) {
      console.error("Error fetching dealer list:", error);
    }
  };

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

  const CustomNoDataComponent = () => (
    <Card className="text-center my-5">
      <p>No records found.</p>
    </Card>
  );

  const Claim = [
    {
      name: "Claim ID",
      selector: (row) => row.unique_key,
      sortable: true,
      style: { whiteSpace: "pre-wrap" },
    },
    {
      name: "Contract ID",
      selector: (row) => row.contract?.unique_key,
      sortable: true,
      style: { whiteSpace: "pre-wrap" },
    },
    {
      name: "Claim Amount",
      selector: (row) => row?.totalAmount,
      sortable: true,
      style: { whiteSpace: "pre-wrap" },
    },
    {
      name: "Action",
      minWidth: "auto",
      maxWidth: "80px",
      cell: (row, index) => {
        // console.log(index, index % 10 == 9)
        return (
          <div className="relative">
            <div
              onClick={() =>
                setSelectedAction(
                  selectedAction === row.unique_key ? null : row.unique_key
                )
              }
            >
              <img
                src={ActiveIcon}
                className="cursor-pointer w-[35px]"
                alt="Active Icon"
              />
            </div>
            {selectedAction === row.unique_key && (
              <SingleView
                ref={dropdownRef}
                onClick={() => setSelectedAction(null)}
                className={`absolute z-[2] w-[80px] drop-shadow-5xl -right-3 mt-2 py-1 border rounded-lg shadow-md top-[1rem]`}
              >
                <>
                  <div onClick={() => localStorage.removeItem("orderMenu")}>
                    <Link
                      to={`/servicer/claimList/${row.unique_key}`}
                      className="text-left py-1 px-2 cursor-pointer w-full flex justify-start"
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
                      {/* <img
                        src={view}
                        className="w-4 h-4 mr-2"
                        alt="eye Image"
                      />{" "} */}
                      View
                    </Link>
                  </div>
                </>
              </SingleView>
            )}
          </div>
        );
      },
    },
  ];

  const formatPhoneNumber = (phoneNumber) => {
    const cleaned = ("" + phoneNumber).replace(/\D/g, ""); // Remove non-numeric characters
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/); // Match groups of 3 digits

    if (match) {
      return `(${match[1]}) ${match[2]}-${match[3]}`;
    }

    return phoneNumber; // Return original phone number if it couldn't be formatted
  };

  const columns = [
    {
      name: "Name",
      selector: (row) => row?.name,
      sortable: true,
      style: { whiteSpace: "pre-wrap" },
    },
    {
      name: "Phone #",
      selector: (row) => "+1" + formatPhoneNumber(row?.phone),
      sortable: true,
    },
    {
      name: "# of Claims",
      selector: (row) =>
        row?.totalOrder == null ? 0 : row.totalClaim.toLocaleString(2),
      sortable: true,
      style: { whiteSpace: "pre-wrap" },
    },
    {
      name: "Claims Amount",
      selector: (row) =>
        `$${row?.claimAmount === undefined
          ? parseInt(0).toLocaleString(2)
          : formatOrderValue(row?.claimAmount ?? parseInt(0))
        }`,
      sortable: true,
    },
  ];

  useEffect(() => {
    setLoading(true);
    if (window.location.pathname === '/servicer/dashboard') {
      const reloadFlag = localStorage.getItem('reloadDashboard');

      if (reloadFlag === 'true') {
        localStorage.setItem('reloadDashboard', 'false');
        setTimeout(() => {
          window.location.reload(true);
          // setLoading(false);
        }, 3000)
      }
    }
  }, []);

  return (
    <>
      <div className="mb-8 ml-3">
        <Headbar />
        <div className="flex mt-2">
          <div className="pl-3">
            <p className="font-bold text-[36px] leading-9	mb-[3px]">Dashboard</p>
          </div>
        </div>
        {loading ? (
          <div className=" fixed z-[999999] bg-[#f9f9f954] backdrop-blur-xl top-0 h-screen w-full left-0 flex py-5">
            <div className="self-center mx-auto">
              <RotateLoader color="#333" />
            </div>
          </div>
        ) : (
          <div className="mt-5">
            <Grid className="s:grid-cols-3 md:grid-cols-6 xl:grid-cols-12">
              <MultiColorView className="col-span-3 cursor-pointer text-white rounded-xl p-8">
                <p className="text-2xl font-bold">
                  {dashboardDetail?.claimData?.numberOfClaims}
                </p>
                <p className=" text-sm">
                  Total Number of Claims
                </p>
              </MultiColorView>
              <MultiColorView className="col-span-3 cursor-pointer text-white rounded-xl p-8">
                <p className="text-2xl font-bold">
                  $
                  {dashboardDetail?.claimData?.valueClaim === undefined
                    ? parseInt(0).toLocaleString(2)
                    : formatOrderValue(
                      dashboardDetail?.claimData?.valueClaim ?? parseInt(0)
                    )}
                </p>
                <p className=" text-sm">
                  Total Value of Claims
                </p>
              </MultiColorView>
              <MultiColorView className="col-span-3 cursor-pointer text-white rounded-xl p-8">
                <p className="text-2xl font-bold">
                  $
                  {dashboardDetail?.claimData?.paidClaimValue === undefined
                    ? parseInt(0).toLocaleString(2)
                    : formatOrderValue(
                      dashboardDetail?.claimData?.paidClaimValue ??
                      parseInt(0)
                    )}
                </p>
                <p className=" text-sm">
                  Total Value of Paid Claims
                </p>
              </MultiColorView>
              <MultiColorView className="col-span-3 cursor-pointer text-white rounded-xl p-8">
                <p className="text-2xl font-bold">
                  $
                  {dashboardDetail?.claimData?.unPaidClaimValue === undefined
                    ? parseInt(0).toLocaleString(2)
                    : formatOrderValue(
                      dashboardDetail?.claimData?.unPaidClaimValue ??
                      parseInt(0)
                    )}
                </p>
                <p className=" text-sm">
                  Total Value of Unpaid Claims
                </p>
              </MultiColorView>
            </Grid>
            <div className="s:hidden md:hidden xl:block">
              <Grid className="s:grid-cols-3 md:grid-cols-6 xl:grid-cols-12 mt-3">
                <div className="col-span-12">
                  <MultiColorView className="p-3 rounded-xl">
                    <p className="font-lg font-bold  pl-2 mb-3">
                      Amount of Claims
                    </p>
                    <BarChart graphData={claimAmount} />
                  </MultiColorView>
                </div>

                <div className="col-span-6 border-2 rounded-xl">
                  <Card>
                    <p className="text-xl font-semibold pl-3 pt-2">
                      Last 5 Completed Claims
                    </p>
                    <div className="">
                      <DataTable
                        columns={Claim}
                        data={claimList}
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
                          </>
                        }
                        highlightOnHover
                        draggableColumns={false}
                        noDataComponent={<CustomNoDataComponent />}
                      />
                    </div>
                  </Card>
                </div>
                <div className="col-span-6 border-2 rounded-xl">
                  <Card>
                    <p className="text-xl font-semibold pl-3 pt-2">Top 5 Dealer</p>
                    <div className="">
                      <DataTable
                        columns={columns}
                        data={dealerList}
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
                          </>
                        }
                        highlightOnHover
                        draggableColumns={false}
                        noDataComponent={<CustomNoDataComponent />}
                      />
                    </div>
                  </Card>
                </div>
              </Grid>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default ServicerDashboard;
